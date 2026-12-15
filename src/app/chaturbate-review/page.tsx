import PlatformLogo from "@/components/PlatformLogo";
import type { Metadata } from "next";
import { getSiteBySlug } from "@/lib/affiliates";
import { buildMetadata } from "@/lib/seo";
import AffiliateCta from "@/components/AffiliateCta";

const site = getSiteBySlug("chaturbate")!;

export const metadata: Metadata = buildMetadata({
  title: "Chaturbate Review: Live Cams",
  description:
    "Read our Chaturbate review of live sex cams, free public rooms, tokens and private shows. Learn what to check in room listings before you join or spend.",
  path: "/chaturbate-review",
});

export default function ChaturbateReviewPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-3">
        <PlatformLogo name="Chaturbate" />
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          Platform review
        </p>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
          Chaturbate Review (2026)
        </h1>
        <p className="text-muted">{site.tagline}</p>
        <AffiliateCta slug="chaturbate" label="Visit Chaturbate" />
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
          Chaturbate is one of the services included in this directory. Use its current room list to explore the available broadcasts and check what each room offers before using any paid features.
        </p>
        <h2 className="text-xl font-bold text-foreground">Tokens & pricing</h2>
        <p>
          Interaction runs on tokens. Pack prices vary by region and promotions.
          Start with a small pack until you know how much you use. Always check
          the current price list inside the site before buying.
        </p>
        <h2 className="text-xl font-bold text-foreground">Who it is for</h2>
        <p>
          Best for users who want free public content first, high model
          variety, and an active tipping culture. If you prefer a quieter,
          more curated European feel, compare with BongaCams.
        </p>
        <h2 className="text-xl font-bold text-foreground">Verdict</h2>
        <p>
          Chaturbate may suit visitors who want a large live directory and a
          free-first way to browse. Compare current rooms with BongaCams and
          LiveJasmin before choosing where to spend.
        </p>
      </section>

      <div className="rounded-2xl border border-accent/30 bg-accent-soft p-6 text-center">
        <p className="mb-4 text-sm font-medium">
          Ready to try Chaturbate? Free to join and watch public rooms.
        </p>
          <AffiliateCta slug="chaturbate" label="Browse Chaturbate" />
      </div>
      <section className="live-panel directory-editorial space-y-3">
        <h2>What to look for on Chaturbate</h2>
        <p>The directory’s Chaturbate tab is useful if you want to look through current channels before opening the provider’s site. Search a familiar name when you have one, and check the provider displayed next to the card to make sure you are following the intended listing. For general browsing, choose a category first and clear it if it hides accounts using another set of labels.</p>
        <p>When a room opens, take a moment to look at the broadcaster’s description and the controls around the video. Public chat, tips and any private option are different parts of the interface. A message in the room can explain how the presenter wants viewers to use those features. Read the current terms in the room before assuming a previous session’s options still apply.</p>
        <p>If you plan to buy tokens, note both the price of the bundle and the amount a room asks for. Check the units, the currency at checkout and whether a paid feature has a minimum duration. The price of a bundle alone does not tell you what you will spend during a session. Decide what you want to use before paying, especially if you are opening the site for the first time.</p>
        <p>On a phone, check whether the room’s chat, player and account controls are comfortable to use before spending. If a stream is hard to view, try a second channel on the same connection before drawing conclusions about the service. Use our BongaCams comparison if you want to check another interface and choose based on the rooms and controls you actually need.</p>
      </section>
    </article>
  );
}
