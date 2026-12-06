export type AffiliateSite = {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  pros: string[];
  cons: string[];
  highlights: string[];
  /** Dynamic partners use their tracked online-room URLs in /go/[slug]. */
  affiliateUrl?: string;
  freeToJoin: boolean;
  bestFor: string;
};

export const affiliateSites: AffiliateSite[] = [
  {
    id: "chaturbate",
    name: "Chaturbate",
    slug: "chaturbate",
    tagline: "Huge free public shows and active tipping culture",
    pros: [
      "Massive model selection online 24/7",
      "Free public chat rooms",
      "Strong mobile experience",
      "Transparent token pricing",
    ],
    cons: ["Public rooms can feel crowded", "Token packs vary by region"],
    highlights: ["Free to watch", "HD streams", "Interactive tips"],
    freeToJoin: true,
    bestFor: "Users who want free shows and high variety",
  },
  {
    id: "bongacams",
    name: "BongaCams",
    slug: "bongacams",
    tagline: "Strong European traffic and flexible private options",
    pros: [
      "Excellent model quality in EU geos",
      "Good private show tools",
      "Regular contests and promotions",
      "Solid free public content",
    ],
    cons: ["Interface can feel busy", "Fewer US-focused models than CB"],
    highlights: ["Free registration", "Token system", "Private shows"],
    freeToJoin: true,
    bestFor: "European audiences and private-show fans",
  },
  {
    id: "livejasmin",
    name: "LiveJasmin",
    slug: "livejasmin",
    tagline: "A curated live directory with premium private-room options",
    pros: [
      "Live rooms supplied by the platform feed",
      "Female, male, couples and other directory choices",
      "Room links can be filtered by visitor location restrictions",
    ],
    cons: ["Some rooms may be restricted by location", "Paid features vary by room"],
    highlights: ["Live listings", "Room filters", "Location-aware links"],
    freeToJoin: false,
    bestFor: "Visitors who prefer a curated room directory",
  },
];

export function getSiteBySlug(slug: string) {
  return affiliateSites.find((s) => s.slug === slug);
}

export function getAffiliateRedirect(slug: string) {
  const site = getSiteBySlug(slug);
  return site?.affiliateUrl ?? null;
}

/** Portfolio sites you already own — link from hub where relevant */
export const portfolioSites = [
  { name: "Sesso Chat", url: "https://sessochat.net", region: "IT" },
  { name: "Webcam Sex Site", url: "https://webcamsex.site", region: "EN" },
  { name: "Webcam Sex Me", url: "https://webcamsex.me", region: "EN" },
  { name: "Live Cam Italia", url: "https://livecamitalia.it", region: "IT" },
  { name: "Sesso Webcam", url: "https://sessowebcam.it", region: "IT" },
  { name: "Modelle Webcam", url: "https://modellewebcam.com", region: "IT" },
  { name: "Webcam Sex ZA", url: "https://webcamsex.co.za", region: "ZA" },
  { name: "Webcam Sex Africa", url: "https://webcamsex.africa", region: "AF" },
];
