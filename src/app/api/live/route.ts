import { isIP } from "node:net";
import { trackedRoomUrl } from "@/lib/tracked-room-url";
import { NextRequest, NextResponse } from "next/server";
import { providers, jasminCategories, type Provider, type Room, type Feed } from "@/lib/live";

type Row = Record<string, unknown>;
const row = (value: unknown): Row => value && typeof value === "object" ? value as Row : {};
const rows = (value: unknown): Row[] => Array.isArray(value) ? value.map(row) : [];
const str = (value: unknown) => typeof value === "string" ? value : "";
const num = (value: unknown) => typeof value === "number" ? value : Number.parseFloat(str(value)) || 0;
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
function room(provider: Provider, name: unknown, link: unknown, image: unknown, labels: string[], hosts: string[], popularity = 0): Room {
  return { provider, name: str(name), url: trackedRoomUrl(link, provider) && url(link, hosts), image: url(image),
    tags: [...new Set(labels.map(t => t.toLowerCase().trim()).filter(t => t && t.length <= 50))], popularity };
}
const gender: Record<string, string> = { f: "women", m: "men", t: "trans", c: "couples", female: "women", male: "men", transgender: "trans", transsexual: "trans", girl: "women", boy: "men", couple: "couples", group: "couples" };
const genderCodes: Record<string, string> = { women: "f", men: "m", trans: "t", couples: "c" };

export async function GET(request: NextRequest) {
  const ip = request.headers.get("cf-connecting-ip") ?? "";
  const country = (request.headers.get("cf-ipcountry") ?? "").toUpperCase();
  const region = (request.headers.get("cf-region-code") ?? "").toUpperCase();
  // Only trust geo headers behind a proxy that strips client-supplied values.
  const trusted = process.env.TRUST_CLOUDFLARE_HEADERS === "1";
  const selected = request.nextUrl.searchParams.get("category") ?? "";
  const selectedGender = request.nextUrl.searchParams.get("gender") ?? "women";
  const page = Math.min(20, Math.max(0, Number.parseInt(request.nextUrl.searchParams.get("page") ?? "", 10) || 0));
  async function load(provider: Provider): Promise<Room[]> {
    if (provider === "Chaturbate") {
      if (!trusted || !isIP(ip)) throw new Error("No trusted visitor IP");
      const params: Record<string, string> = { wm: process.env.CHATURBATE_WM || "LnrJ2", client_ip: ip, limit: "100", offset: String(page * 100) };
      const code = genderCodes[selectedGender];
      if (code) params.gender = code;
      else if (selected === "hd") params.hd = "true";
      if (selected === "hd") params.hd = "true";
      else if (selected && !genderCodes[selected] && selected !== "new") params.tag = selected;
      const data = row(await get("https://chaturbate.com/api/public/affiliates/onlinerooms/", params));
      if (!Array.isArray(data.results)) throw new Error("Unexpected Chaturbate response");
      return rows(data.results).map(r => room(provider, r.username, r.chat_room_url_revshare, r.image_url_360x270 ?? r.image_url,
        [gender[str(r.gender)] ?? "", ...(r.is_hd === true ? ["hd"] : []), ...(r.is_new === true ? ["new"] : []), ...tags(r.tags)], ["chaturbate.com"], num(r.num_users)));
    }
    if (provider === "BongaCams") {
      const data = await get("https://bngprm.com/promo.php", {
        c: process.env.BONGACAMS_CAMPAIGN || "777506", type: "api", api_v: "1", api_type: "json", limit: "1000",
      });
      if (!Array.isArray(data)) throw new Error("Unexpected BongaCams response");
      // The online feed has returned `status` as booleans and provider-specific
      // strings across API versions. Trust the Online endpoint unless it
      // explicitly marks a room offline.
      return rows(data).filter(r => r.status !== false && !["false", "0", "offline", "off"].includes(str(r.status).toLowerCase())).map(r => {
        const g = str(r.gender).toLowerCase();
        const modelGender = /couple|paar|duo|group|gruppe/.test(g) ? "couples"
          : /trans|shemale|transgender/.test(g) ? "trans"
          : /female|woman|girl|frau|weiblich/.test(g) ? "women"
          : /male|man|boy|mann|männlich|maennlich/.test(g) ? "men"
          : gender[g] ?? g;
        return room(provider, r.display_name || r.username, r.chat_url, row(r.profile_images).thumbnail_image_medium ?? r.thumbnail_image_medium,
          [modelGender, ...(r.hd_cam === true || r.hd_cam === "1" || r.hd_cam === 1 ? ["hd"] : []), ...(r.is_new === true ? ["new"] : []), ...tags(r.tags)], ["bongacams.com", "bngprm.com", "bongacams.xxx"], num(r.members_count));
      }).filter(model => selectedGender === "all" || model.tags.includes(selectedGender));
    }
    const psId = process.env.AWE_PS_ID, accessKey = process.env.AWE_ACCESS_KEY;
    if (!psId || !accessKey || !trusted || !/^[A-Z]{2}$/.test(country) || country === "XX" || (country === "US" && !/^[A-Z]{2}$/.test(region))) {
      throw new Error("LiveJasmin credentials or visitor location unavailable");
    }
    const genderCategory: Record<string, string> = { women: "girl", men: "boy", couples: "couple", trans: "transgender" };
    const contentCategory = selected.replaceAll("-", " ");
    const selectedIsGender = Boolean(genderCategory[contentCategory]);
    const mapped = selected && !selectedIsGender ? contentCategory : genderCategory[selectedGender] ?? "";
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
      const persons = rows(r.persons);
      const sex = str(persons[0]?.sex ?? r.sex).toLowerCase();
      const sexGender = gender[sex] ?? "";
      const modelGender = gender[category] || sexGender || category;
      if (selectedGender !== "all" && !selectedIsGender) {
        const female = ["female", "woman", "girl"].includes(sex);
        const male = ["male", "man", "boy"].includes(sex);
        const trans = ["transgendered", "transgender", "shemale", "hermaphrodite"].includes(sex);
        // AWE already scopes gender-category feeds (girl/boy/couple/transgender).
        // Extended person details are optional, so use the feed category as a
        // reliable fallback when the `persons` array is absent.
        if (selectedGender === "women" && !(female || (!sex && modelGender === "women"))) return null;
        if (selectedGender === "men" && !(male || (!sex && modelGender === "men"))) return null;
        if (selectedGender === "trans" && !(trans || (!sex && modelGender === "trans"))) return null;
        if (selectedGender === "couples") return null;
      }
      return room(provider, r.performerId, r.chatRoomUrl, row(r.profilePictureUrl).size320x180,
        [...new Set([modelGender, category, ...tags(r.tags), ...tags(row(r.details).tags)])], ["awempire.com", "livejasmin.com", "ctwmsg.com"], num(row(r.details).modelRating ?? r.modelRating));
    }).filter((model): model is Room => model !== null);
  }
  const feed = await Promise.all(providers.map(async (provider): Promise<Feed> => {
    try {
      const unique = new Map<string, Room>();
      for (const item of await load(provider)) if (item.name && item.url) unique.set(item.url, item);
      return { provider, status: "ok", rooms: [...unique.values()].sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0)) };
    } catch { return { provider, status: "unavailable", rooms: [] }; }
  }));
  return NextResponse.json(feed, { headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" } });
}
