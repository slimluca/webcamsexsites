import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Affiliate Disclosure",
  description: "How WebcamSexSites.com earns commissions from affiliate links to live cam platforms.",
  path: "/affiliate-disclosure",
});

export default function DisclosurePage() {
  return (
    <article className="mx-auto max-w-2xl space-y-4 text-sm leading-relaxed text-muted">
      <h1 className="text-3xl font-black text-foreground">
        Affiliate Disclosure
      </h1>
      <p>
        WebcamSexSites.com participates in affiliate programmes operated by major live cam platforms, including Chaturbate, BongaCams, and others. If you click an affiliate link and then register or spend money on the destination site, we may earn a commission. This costs you nothing extra.
      </p>
      <p>
        Rankings, reviews, and editorial text are written independently. Affiliate relationships do not buy higher placement or influence scores. We only recommend platforms that require models to be 18 or older.
      </p>
      <p>
        Always do your own research and check current pricing, terms, and refund policies directly on the platform before spending money. Affiliate links are clearly marked and redirect through our tracking paths.
      </p>
      <p>
        For questions about this disclosure, use the contact method listed in our Privacy Policy.
      </p>
    </article>
  );
}
