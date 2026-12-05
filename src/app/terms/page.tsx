import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description: "Terms of use for WebcamSexSites.com — adult-only directory of live cam platforms.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-2xl space-y-4 text-sm leading-relaxed text-muted">
      <h1 className="text-3xl font-black text-foreground">Terms of Use</h1>
      <p>Last updated: December 5, 2026</p>
      <p>
        This website is intended for adults only. By using WebcamSexSites.com you confirm that you are at least 18 years old (or the age of majority in your jurisdiction). If you are under that age, leave immediately.
      </p>
      <p>
        Content on this site is informational and for entertainment. We provide reviews, comparisons, and a directory of live cam platforms. We are not responsible for the content, availability, pricing, or conduct of any third-party platform linked from this site.
      </p>
      <p>
        We may earn affiliate commissions when you click a link and register or spend money on a partner platform. These commissions do not affect editorial independence. See our Affiliate Disclosure for details.
      </p>
      <p>
        Live model listings change constantly. We do not guarantee that any particular model is online or that any stream will remain available. Always verify age and platform terms directly with the provider.
      </p>
      <p>
        We may update these terms at any time. Continued use of the site after changes means you accept the current terms. All models shown through linked platforms are required by those platforms to be 18 or older.
      </p>
    </article>
  );
}
