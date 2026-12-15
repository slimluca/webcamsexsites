import PlatformLogo from "@/components/PlatformLogo";
import type { Metadata } from "next";
import { getSiteBySlug } from "@/lib/affiliates";
import { buildMetadata } from "@/lib/seo";
import AffiliateCta from "@/components/AffiliateCta";

const site = getSiteBySlug("bongacams")!;

export const metadata: Metadata = buildMetadata({
  title: "BongaCams Review: Live Cams",
  description:
    "Explore BongaCams live sex cams in this practical review of public rooms, tokens and private shows. Check current listings and provider terms before spending.",
  path: "/bongacams-review",
});

export default function BongaCamsReviewPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-3">
        <PlatformLogo name="BongaCams" />
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          Platform review
        </p>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
          BongaCams Review (2026)
        </h1>
        <p className="text-muted">{site.tagline}</p>
        <AffiliateCta slug="bongacams" label="Visit BongaCams" />
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-card-border bg-card p-5">
          <h2 className="mb-3 text-sm font-bold text-success">Pros</h2>
          <ul className="space-y-2 text-sm text-muted">
            {site.pros.map((p) => (
              <li key={p}>• {p}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-card-border bg-card p-5">
          <h2 className="mb-3 text-sm font-bold text-accent">Cons</h2>
          <ul className="space-y-2 text-sm text-muted">
            {site.cons.map((c) => (
              <li key={c}>• {c}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="space-y-3 text-sm leading-relaxed text-muted">
        <h2 className="text-xl font-bold text-foreground">Overview</h2>
        <p>
          BongaCams is a major live cam network with particularly strong reach
          in Europe. Free public shows sit alongside paid privates and a full
          token economy. Contests and promotions keep the homepage active.
        </p>
        <h2 className="text-xl font-bold text-foreground">Who it is for</h2>
        <p>
          Compare the room descriptions and controls that matter to you, particularly if you expect to use chat or private sessions.
        </p>
        <h2 className="text-xl font-bold text-foreground">Verdict</h2>
        <p>
          BongaCams is one of the three platforms represented in this live
          directory. Compare its current feed with Chaturbate and LiveJasmin,
          then review the provider’s own terms and room details before choosing
          a service.
        </p>
      </section>

      <div className="rounded-2xl border border-accent/30 bg-accent-soft p-6 text-center">
        <p className="mb-4 text-sm font-medium">
          Try BongaCams free — register and browse public rooms.
        </p>
          <AffiliateCta slug="bongacams" label="Browse BongaCams rooms" />
      </div>
      <section className="live-panel directory-editorial space-y-3">
        <h2>What to check when opening a BongaCams room</h2>
        <p>Choose BongaCams in the live directory if you want to look through the rooms currently supplied by that feed. The separate platform tab can save you opening a result from another service by mistake. When you know an account, search its public name. When you are exploring, choose a relevant category and widen the filter if the current selection gives you few results.</p>
        <p>The provider’s room information is the place to check whether a chat is open to visitors and what changes when you sign in. Read the rules posted by the broadcaster and look at the controls shown around the player. A public room, a tip and a private session are separate options. Compare the ones you would actually use, regardless of what a room preview or tag suggests.</p>
        <p>Before paying, check the amount on the platform screen, the room rate and whether the service gives a minimum session length. Remember the amount of local currency you intend to spend as well as any token amount. A balance displayed in units may be easy to misread if you are comparing it with a service that uses different bundles. Keep payment decisions inside the official platform.</p>
        <p>If you are choosing between BongaCams and Chaturbate, try opening a source room from each tab and see which interface makes the current options clearer for you. A directory snapshot can help you find a room today. It cannot tell you how many channels will be available when you return or whether that particular presenter will be online.</p>
      </section>
    </article>
  );
}
