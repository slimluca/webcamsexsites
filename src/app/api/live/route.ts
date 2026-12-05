import { isIP } from "node:net";
import { NextRequest, NextResponse } from "next/server";
import { providers, jasminCategories, type Provider, type Room, type Feed } from "@/lib/live";

type Row = Record<string, unknown>;
const row = (value: unknown): Row => value && typeof value === "object" ? value as Row : {};
const rows = (value: unknown): Row[] => Array.isArray(value) ? value.map(row) : [];
const str = (value: unknown) => typeof value === "string" ? value : "";
const tags = (value: unknown) => Array.isArray(value) ? value.map(str) : Object.keys(row(value));
function url(value: unknown, hosts?: string[]) {
  try {
    const input = str(value);
    const parsed = new URL(input.startsWith("//") ? "https:" + input : input.replace(/^http:/, "https:"));
    return parsed.protocol === "https:" && !parsed.username && !parsed.password &&
      (!hosts || hosts.some(host => parsed.hostname === host || parsed.hostname.endsWith("." + host))) ? parsed.href : "";
  } catch { return ""; }
}
async function get(endpoint: string, params: Record<string, string>) {
  const response = await fetch(endpoint + "?" + new URLSearchParams(params), {
    signal: AbortSignal.timeout(7000), cache: "no-store",
  });
  if (!response.ok) throw new Error("Provider unavailable");
  return await response.json() as unknown;
}
function room(provider: Provider, name: unknown, link: unknown, image: unknown, labels: string[], hosts: string[]): Room {
  return { provider, name: str(name), url: url(link, hosts), image: url(image),
    tags: [...new Set(labels.map(t => t.toLowerCase().trim()).filter(t => t && t.length <= 50))] };
}
const gender: Record<string, string> = { f: "women", m: "men", t: "trans", c: "couples", female: "women", male: "men", transgender: "trans", transsexual: "trans", girl: "women", boy: "men", couple: "couples" };

export async function GET(request: NextRequest) {
  const ip = request.headers.get("cf-connecting-ip") ?? "";
  const country = (request.headers.get("cf-ipcountry") ?? "").toUpperCase();
  const region = (request.headers.get("cf-region-code") ?? "").toUpperCase();
  // Only trust geo headers behind a proxy that strips client-supplied values.
  const trusted = process.env.TRUST_CLOUDFLARE_HEADERS === "1";
  const selected = request.nextUrl.searchParams.get("category") ?? "";
  const page = Math.min(20, Math.max(0, Number.parseInt(request.nextUrl.searchParams.get("page") ?? "", 10) || 0));
  async function load(provider: Provider): Promise<Room[]> {
    if (provider === "Chaturbate") {
      if (!trusted || !isIP(ip)) throw new Error("No trusted visitor IP");
      const params: Record<string, string> = { wm: process.env.CHATURBATE_WM || "LnrJ2", client_ip: ip, limit: "100", offset: String(page * 100) };
      const code = Object.entries(gender).find(([key, value]) => key.length === 1 && value === selected)?.[0];
      if (code) params.gender = code;
      else if (selected === "hd") params.hd = "true";
      else if (selected && selected !== "new") params.tag = selected;
      const data = row(await get("https://chaturbate.com/api/public/affiliates/onlinerooms/", params));
      if (!Array.isArray(data.results)) throw new Error("Unexpected Chaturbate response");
      return rows(data.results).map(r => room(provider, r.username, r.chat_room_url_revshare ?? r.chat_room_url, r.image_url_360x270 ?? r.image_url,
        [gender[str(r.gender)] ?? "", ...(r.is_hd === true ? ["hd"] : []), ...(r.is_new === true ? ["new"] : []), ...tags(r.tags)], ["chaturbate.com"]));
    }
    if (provider === "BongaCams") {
      const data = await get("https://bngprm.com/promo.php", {
        c: process.env.BONGACAMS_CAMPAIGN || "777506", type: "api", api_v: "1", api_type: "json", limit: "1000",
      });
      if (!Array.isArray(data)) throw new Error("Unexpected BongaCams response");
      return rows(data).filter(r => r.status === true).map(r => {
        const g = str(r.gender).toLowerCase();
        return room(provider, r.display_name || r.username, r.chat_url, row(r.profile_images).thumbnail_image_medium ?? r.thumbnail_image_medium,
          [g.startsWith("couple") ? "couples" : gender[g] ?? g, ...(r.hd_cam === true || r.hd_cam === "1" || r.hd_cam === 1 ? ["hd"] : []), ...(r.is_new === true ? ["new"] : []), ...tags(r.tags)], ["bongacams.com", "bngprm.com", "bongacams.xxx"]);
      });
    }
    const psId = process.env.AWE_PS_ID, accessKey = process.env.AWE_ACCESS_KEY;
    if (!psId || !accessKey || !trusted || !/^[A-Z]{2}$/.test(country) || country === "XX" || (country === "US" && !/^[A-Z]{2}$/.test(region))) {
      throw new Error("LiveJasmin credentials or visitor location unavailable");
    }
    const mapped = selected === "women" ? "girl" : selected === "men" ? "boy" : selected === "couples" ? "couple" : selected === "trans" ? "transgender" : selected.replaceAll("-", " ");
    const requested = jasminCategories.includes(mapped) ? [mapped] : jasminCategories;
    const results = await Promise.allSettled(requested.map(async category => {
      const data = row(await get("https://atwmcd.com/api/model/feed", {
        psId, accessKey, category, limit: "1000", showOffline: "0", siteId: "jsm", imageSizes: "320x180", imageType: "glamour",
      }));
      if (data.status !== "OK" || !Array.isArray(row(data.data).models)) throw new Error("Unexpected LiveJasmin response");
      return rows(row(data.data).models);
    }));
    if (results.every(result => result.status === "rejected")) throw new Error("LiveJasmin unavailable");
    const localCountry = country === "GB" ? "UK" : country;
    return results.flatMap(result => result.status === "fulfilled" ? result.value : []).filter(r => {
      if (!Array.isArray(r.bannedCountries) || str(r.status).toLowerCase() === "offline") return false;
      return !r.bannedCountries.some(value => [localCountry, country, `${country}:${region}`].includes(str(value).toUpperCase()));
    }).map(r => {
      const category = str(r.category).toLowerCase();
      return room(provider, r.performerId, r.chatRoomUrl, row(r.profilePictureUrl).size320x180,
        [gender[category] ?? category], ["awempire.com", "livejasmin.com"]);
    });
  }
  const feed = await Promise.all(providers.map(async (provider): Promise<Feed> => {
    try {
      const unique = new Map<string, Room>();
      for (const item of await load(provider)) if (item.name && item.url) unique.set(item.url, item);
      return { provider, status: "ok", rooms: [...unique.values()] };
    } catch { return { provider, status: "unavailable", rooms: [] }; }
  }));
  return NextResponse.json(feed, { headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" } });
}
