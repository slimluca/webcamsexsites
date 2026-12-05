import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "LiveJasmin Review 2026 — Premium HD Private Shows",
  description:
    "LiveJasmin review: premium live sex cams, HD private shows, model quality, country restrictions, and how it compares to free public platforms in 2026.",
  path: "/livejasmin-review",
});

export default function LiveJasminReviewPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          Review · Premium platform
        </p>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
          LiveJasmin Review (2026)
        </h1>
        <p className="text-muted">
          Premium live sex cams with a focus on private shows and higher production values.
        </p>
      </header>

      <section className="space-y-3 text-sm leading-relaxed text-muted">
        <h2 className="text-xl font-bold text-foreground">Overview</h2>
        <p>
          LiveJasmin is a long-established premium live cam platform. It emphasises private one-on-one shows and polished HD streams rather than large free public rooms. Models are generally presented in a more curated style compared with the high-volume free rooms on Chaturbate or BongaCams.
        </p>
        <h2 className="text-xl font-bold text-foreground">Free previews vs paid private shows</h2>
        <p>
          You can often view short free previews. Full interaction and longer private sex shows require credits. Pricing is per-minute and varies by model. There is no large free public tipping culture like Chaturbate; the focus is on paid private sessions.
        </p>
        <h2 className="text-xl font-bold text-foreground">Country restrictions</h2>
        <p>
          LiveJasmin applies geographic restrictions. Some models, full profiles, or certain features may not be available depending on your country. Always check what is visible from your location. Our live directory respects these restrictions when displaying LiveJasmin listings.
        </p>
        <h2 className="text-xl font-bold text-foreground">Who it is for</h2>
        <p>
          Best for users who prefer higher-quality HD private shows and are willing to pay per minute rather than tip in free public rooms. If free public volume is your priority, start with Chaturbate or BongaCams and use LiveJasmin as a premium alternative.
        </p>
        <h2 className="text-xl font-bold text-foreground">How to browse LiveJasmin here</h2>
        <p>
          Use the LiveJasmin tab in the live directory on the homepage to see currently available models. Availability changes constantly. We do not invent model details or guarantee any particular performer is online.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-foreground">FAQ</h2>
        <div className="space-y-3 text-sm text-muted">
          <div>
            <h3 className="font-semibold text-foreground">Is LiveJasmin free?</h3>
            <p>Short previews are often free. Full private shows require credits.</p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Why can’t I see some models?</h3>
            <p>LiveJasmin restricts certain content by country. The directory follows those rules.</p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground">How does it compare to Chaturbate?</h3>
            <p>Chaturbate offers far more free public rooms. LiveJasmin is more premium and private-show focused.</p>
          </div>
        </div>
      </section>

      <div className="rounded-2xl border border-accent/30 bg-accent-soft p-6 text-center">
        <p className="mb-4 text-sm font-medium">
          Browse current LiveJasmin models in the live directory.
        </p>
        <Link
          href="/"
          className="inline-block rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-hover"
        >
          Open live directory
        </Link>
      </div>
    </article>
  );
}
