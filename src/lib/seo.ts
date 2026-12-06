import type { Metadata } from "next";

const siteName = "Webcam Sex Sites";
const siteUrl = "https://webcamsexsites.com";
const defaultDescription =
  "Browse live sex cams from Chaturbate, BongaCams and LiveJasmin. Search adult webcam rooms by channel, provider tag and model gender, then explore current listings.";

export function buildMetadata({
  title,
  description = defaultDescription,
  path = "/",
  noIndex = false,
}: {
  title: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
}): Metadata {
  const url = `${siteUrl}${path}`;
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;

  return {
    title: fullTitle,
    description,
    keywords: ["adult live webcam directory", "live cam rooms", "webcam platform reviews"],
    authors: [{ name: siteName }],
    publisher: siteName,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName,
      type: "website",
      locale: "en_GB",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    other: {
      rating: "adult",
    },
  };
}

export { siteName, siteUrl, defaultDescription };
