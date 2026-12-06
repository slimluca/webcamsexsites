import type { Metadata } from "next";
import { affiliateSites } from "@/lib/affiliates";
import { buildMetadata } from "@/lib/seo";
import AffiliateCta from "@/components/AffiliateCta";
import SiteCard from "@/components/SiteCard";

export const metadata: Metadata = buildMetadata({
  title: "Free Webcam Sex Sites — Watch Live Without Paying",
  description:
    "Best free webcam sex sites with real public rooms. No signup required to watch on many platforms. Compare free live cam options for 2026.",
  path: "/free-webcam-sex-sites",
});

export default function FreeWebcamSitesPage() {
  const freeSites = affiliateSites.filter((s) => s.freeToJoin);

  return (
    <article className="space-y-10">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          Free to watch
        </p>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
          Free Webcam Sex Sites
        </h1>
        <p className="max-w-2xl text-muted">
          Some platforms let visitors view public rooms without paying, while
          tips and private sessions are optional paid features. Check each
          provider’s current access and pricing terms before use.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-3">
        {freeSites.map((site) => (
          <SiteCard key={site.id} site={site} />
        ))}
      </div>

      <section className="space-y-3 text-sm leading-relaxed text-muted">
        <h2 className="text-xl font-bold text-foreground">
          What “free” actually means
        </h2>
        <p>
          Free usually means public chat rooms. Models set goals and tip menus;
          viewers who tip get more interaction. Private shows cost tokens or
          per-minute rates. Check the current room controls to see what is available without payment.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <AffiliateCta slug="chaturbate" label="Free on Chaturbate" />
          <AffiliateCta slug="bongacams" label="Free on BongaCams" />
          <AffiliateCta slug="livejasmin" label="Browse LiveJasmin" />
        </div>
      </section>
      <section className="live-panel directory-editorial space-y-3">
        <h2>Check what free viewing includes</h2>
        <p>When you see a webcam service described as free, check what you can do before entering payment details. A directory listing costs nothing to browse, but that does not tell you what the destination permits without an account. Try opening a room and look for whether the video plays, whether the chat is visible and whether the site asks you to register before you can post. Those are separate levels of access.</p>
        <p>A public stream can include optional prompts to tip or buy credits. If you want to stay within a zero-spend budget, leave those options alone and continue watching only while the platform offers public access. If the room changes to a paid mode, check the new access message instead of assuming the original video will stay available. You can return to the directory and see what other rooms are open.</p>
        <p>If you are comparing services, start with Chaturbate or BongaCams in the live directory and use the platform label on each result to see where it will open. Check the provider’s own screens for the latest rules. Browsing access may depend on the room, your location and whether you are already signed in. A link to a current room is not an assurance that its public viewing options will remain the same.</p>
        <p>If you later decide to pay, check the full price and what the option covers before adding a card or buying tokens. Keep the purchase on the official platform. Some links in this guide are tracked and may earn this site a commission when a referral qualifies.</p>
      </section>
    </article>
  );
}
