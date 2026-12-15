import { NextResponse } from "next/server";
import { isIP } from "node:net";
import { trackedRoomUrl } from "@/lib/tracked-room-url";
import { getAffiliateRedirect } from "@/lib/affiliates";
import { getCategoryBySlug } from "@/lib/categories";
import { jasminCategories } from "@/lib/live";

type Ctx = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, context: Ctx) {
  const { slug } = await context.params;
  const requestUrl = new URL(_request.url);
  const categorySlug = requestUrl.searchParams.get("category") || "";
  const selectedCategory = getCategoryBySlug(categorySlug);
  if (categorySlug && !selectedCategory) return new NextResponse(null, { status: 404 });
  const tag = selectedCategory?.tag || "";
  const normalizedTag = normalizeTag(tag);
  const selectedGender = categorySlug === "men" || categorySlug === "gay" ? "m"
    : categorySlug === "couples" || categorySlug === "group" ? "c"
    : categorySlug === "trans" ? "t" : "f";

  // Use Chaturbate's rev-share room URL from the online feed, so the viewer
  // CTA is tracked and points to a live, popular room. Model registration is
  // kept on the separate /become-a-model page.
  if (slug === "chaturbate") {
    try {
      const ip = _request.headers.get("cf-connecting-ip") || "";
      if (process.env.TRUST_CLOUDFLARE_HEADERS !== "1" || !isIP(ip)) throw new Error("Trusted visitor IP unavailable");
      const query = new URLSearchParams({ wm: process.env.CHATURBATE_WM || "LnrJ2", client_ip: ip, gender: selectedGender, limit: "100" });
      if (tag && !["hd", "new", "women", "men", "couples", "group", "trans"].includes(categorySlug)) query.set("tag", tag);
      if (categorySlug === "hd") query.set("hd", "true");
      const response = await fetch(`https://chaturbate.com/api/public/affiliates/onlinerooms/?${query}`, {
        cache: "no-store", signal: AbortSignal.timeout(7000),
      });
      if (!response.ok) throw new Error("Chaturbate affiliate feed unavailable");
      const payload = await response.json() as { results?: unknown };
      if (!Array.isArray(payload.results)) throw new Error("Invalid Chaturbate feed");
      const rooms = payload.results.filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"));
      const matchingRooms = rooms.filter(room => categorySlug !== "new" || room.is_new === true)
        .filter(room => categorySlug !== "hd" || room.is_hd === true);
      matchingRooms.sort((a, b) => Number(b.num_users ?? 0) - Number(a.num_users ?? 0));
      for (const room of matchingRooms) {
        const destination = trackedRoomUrl(room.chat_room_url_revshare, "Chaturbate");
        if (destination) return NextResponse.redirect(destination, 302);
      }
      throw new Error("No tracked Chaturbate rooms available");
    } catch {
      // A category may have no eligible rooms. Retry the general partner
      // route once, which still requires a validated affiliate destination.
      if (categorySlug) return new NextResponse(null, { status: 302, headers: { Location: `/go/${slug}`, "Cache-Control": "no-store" } });
      return NextResponse.json({ error: "Chaturbate tracked room link is temporarily unavailable." }, { status: 503 });
    }
  }

  // BongaCams promo-feed room URLs already carry the campaign attribution.
  // Direct visitors to the most popular eligible live room rather than to an
  // untracked homepage URL or a made-up campaign link.
  if (slug === "bongacams") {
    try {
      const campaign = process.env.BONGACAMS_CAMPAIGN || "777506";
      const response = await fetch(
        `https://bngprm.com/promo.php?${new URLSearchParams({ c: campaign, type: "api", api_v: "1", api_type: "json", limit: "1000" })}`,
        { cache: "no-store", signal: AbortSignal.timeout(7000) },
      );
      if (!response.ok) throw new Error("BongaCams affiliate feed unavailable");
      const data: unknown = await response.json();
      if (Array.isArray(data)) {
        const models = data.filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"));
        const selectedModels = models.filter(model => {
          const gender = String(model.gender ?? "").toLowerCase();
          const genderMatch = selectedGender === "m" ? /^(?:m|male|man|boy|mann|männlich|maennlich)$/.test(gender)
            : selectedGender === "c" ? /couple|paar|duo|group|gruppe/.test(gender)
            : selectedGender === "t" ? /trans|shemale/.test(gender)
            : /female|woman|girl|frau|weiblich/.test(gender);
          if (!genderMatch) return false;
          if (!categorySlug) return true;
          if (categorySlug === "hd") return model.hd_cam === true || model.hd_cam === "1" || model.hd_cam === 1;
          if (categorySlug === "new") return model.is_new === true || model.is_new === "1" || model.is_new === 1;
          if (["women", "men", "couples", "group", "trans"].includes(categorySlug)) return true;
          const modelTags = Array.isArray(model.tags) ? model.tags.map(String) : Object.keys(model.tags && typeof model.tags === "object" ? model.tags as object : {});
          return modelTags.some(value => normalizeTag(value).startsWith(normalizedTag));
        });
        selectedModels.sort((a, b) => Number(b.members_count ?? 0) - Number(a.members_count ?? 0));
        for (const model of selectedModels) {
          const status = String(model.status).toLowerCase();
          if (model.status === false || ["false", "0", "offline", "off"].includes(status)) continue;
          const destination = trackedRoomUrl(model.chat_url, "BongaCams");
          if (destination) return NextResponse.redirect(destination, 302);
        }
      }
      throw new Error("No tracked BongaCams rooms available");
    } catch {
      // A category may have no eligible rooms. Retry the general partner
      // route once, which still requires a validated affiliate destination.
      if (categorySlug) return new NextResponse(null, { status: 302, headers: { Location: `/go/${slug}`, "Cache-Control": "no-store" } });
      return NextResponse.json({ error: "BongaCams tracked room link is temporarily unavailable." }, { status: 503 });
    }
  }

  // LiveJasmin's feed supplies tracked room URLs. Respect its banned-country
  // list before redirecting a visitor to a model's room.
  if (slug === "livejasmin") {
    try {
      const psId = process.env.AWE_PS_ID;
      const accessKey = process.env.AWE_ACCESS_KEY;
      const trustedGeo = process.env.TRUST_CLOUDFLARE_HEADERS === "1";
      const country = (_request.headers.get("cf-ipcountry") || "").toUpperCase();
      const region = (_request.headers.get("cf-region-code") || "").toUpperCase();
      if (!psId || !accessKey || !trustedGeo || !/^[A-Z]{2}$/.test(country) || country === "XX" || (country === "US" && !/^[A-Z]{2}$/.test(region))) throw new Error("LiveJasmin feed credentials or trusted visitor location unavailable");
      const localCountry = country === "GB" ? "UK" : country;
      const genderCategory = categorySlug === "men" || categorySlug === "gay" ? "boy"
        : categorySlug === "couples" || categorySlug === "group" ? "couple"
        : categorySlug === "trans" ? "transgender" : "girl";
      const requestedCategory = jasminCategories.includes(tag.replaceAll("-", " ")) ? tag.replaceAll("-", " ") : genderCategory;
      const query = new URLSearchParams({ psId, accessKey, category: requestedCategory, limit: "1000", showOffline: "0", siteId: "jsm", imageSizes: "320x180", imageType: "glamour" });
      const response = await fetch(`https://atwmcd.com/api/model/feed?${query}`, {
        cache: "no-store", signal: AbortSignal.timeout(7000),
      });
      if (!response.ok) throw new Error("LiveJasmin affiliate feed unavailable");
      const payload = await response.json() as { status?: unknown; data?: { models?: unknown } };
      if (payload.status !== "OK" || !Array.isArray(payload.data?.models)) throw new Error("Invalid LiveJasmin feed");
      const models = payload.data.models.filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"));
      models.sort((a, b) => Number((b.details as Record<string, unknown> | undefined)?.modelRating ?? b.modelRating ?? 0) - Number((a.details as Record<string, unknown> | undefined)?.modelRating ?? a.modelRating ?? 0));
      for (const model of models) {
        if (!Array.isArray(model.bannedCountries)) continue;
        const banned = model.bannedCountries.map(value => String(value).trim().toUpperCase());
        if (banned.some(value => [country, localCountry, `${country}:${region}`, `${localCountry}:${region}`].includes(value))) continue;
        if (String(model.status).toLowerCase() === "offline") continue;
        const persons = Array.isArray(model.persons) ? model.persons as Array<Record<string, unknown>> : [];
        const sex = String(persons[0]?.sex ?? model.sex ?? "").toLowerCase();
        const modelCategory = String(model.category ?? "").toLowerCase();
        const genderAllowed = selectedGender === "m" ? /^(?:m|male|man|boy)$/.test(sex) || (!sex && modelCategory === "boy")
          : selectedGender === "c" ? /couple|duo|group/.test(sex) || ["couple", "group"].includes(modelCategory)
          : selectedGender === "t" ? /trans/.test(sex) || (!sex && /trans/.test(modelCategory))
          : /female|woman|girl/.test(sex) || (!sex && (modelCategory === "girl" || requestedCategory === "girl"));
        if (!genderAllowed) continue;
        if (categorySlug && !["women", "men", "couples", "group", "trans"].includes(categorySlug) && !jasminCategories.includes(tag.replaceAll("-", " "))) {
          const modelTags = Array.isArray(model.tags) ? model.tags.map(String) : Object.keys(model.tags && typeof model.tags === "object" ? model.tags as object : {});
          if (![modelCategory, ...modelTags].some(value => normalizeTag(value).startsWith(normalizedTag))) continue;
        }
        const destination = trackedRoomUrl(model.chatRoomUrl, "LiveJasmin");
        if (destination) return NextResponse.redirect(destination, 302);
      }
      throw new Error("No eligible LiveJasmin rooms available");
    } catch {
      // A category may have no eligible rooms. Retry the general partner
      // route once, which still requires a validated affiliate destination.
      if (categorySlug) return new NextResponse(null, { status: 302, headers: { Location: `/go/${slug}`, "Cache-Control": "no-store" } });
      return NextResponse.json({ error: "LiveJasmin tracked room link is temporarily unavailable." }, { status: 503 });
    }
  }

  const url = getAffiliateRedirect(slug);

  if (!url) {
    return NextResponse.redirect(new URL("/", _request.url), 302);
  }

  return NextResponse.redirect(url, 302);
}

function normalizeTag(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}
