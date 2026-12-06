import type { Metadata } from "next";
import Link from "next/link";
import { affiliateSites } from "@/lib/affiliates";
import SiteCard from "@/components/SiteCard";
import { buildMetadata } from "@/lib/seo";
import AffiliateCta from "@/components/AffiliateCta";

export const metadata: Metadata = buildMetadata({
  title: "Live Webcam Sites Compared: Chaturbate, BongaCams & LiveJasmin",
  description:
    "Compare live adult webcam platforms, browse current rooms and see how Chaturbate, BongaCams and LiveJasmin differ. Affiliate links are disclosed.",
  path: "/best-webcam-sites",
});

export default function BestWebcamSitesPage() {
  return (
    <article className="space-y-10">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          Platform comparison
        </p>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
          Compare Live Webcam Sites
        </h1>
        <p className="max-w-2xl text-muted">
          Compare the live platforms in this directory by their listings,
          browsing style and available room types. We do not publish invented
          scores or claim that affiliate placement proves a platform is best.
        </p>
      </header>

      <div className="overflow-x-auto rounded-2xl border border-card-border">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-card text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">Site</th>
              <th className="px-4 py-3 font-semibold">Best for</th>
              <th className="px-4 py-3 font-semibold">Directory</th>
              <th className="px-4 py-3 font-semibold"></th>
            </tr>
          </thead>
          <tbody>
            {affiliateSites.map((site) => (
              <tr
                key={site.id}
                className="border-t border-card-border hover:bg-card/60"
              >
                <td className="px-4 py-3 font-semibold">{site.name}</td>
                <td className="px-4 py-3 text-muted">{site.bestFor}</td>
                <td className="px-4 py-3">Live listings</td>
                <td className="px-4 py-3">
                  <AffiliateCta slug={site.slug} label="Visit" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs leading-relaxed text-muted">
        We may earn a commission when you follow a partner link. This does not
        change the live room sorting, which uses provider-supplied popularity or
        rating data where available. See our <Link href="/affiliate-disclosure" className="text-accent underline">affiliate disclosure</Link>.
      </p>

      <div className="grid gap-5 md:grid-cols-3">
        {affiliateSites.map((site) => (
          <SiteCard key={site.id} site={site} />
        ))}
      </div>

      <section className="space-y-3 text-sm leading-relaxed text-muted">
        <h2 className="text-xl font-bold text-foreground">
          How to choose a webcam site
        </h2>
        <p>
          Start with free public rooms to learn the interface. Move to private
          shows only when you know what you want. Compare token prices and
          refund policies before buying large packs. Mobile performance matters
          — test the site on your phone before spending.
        </p>
        <p>
          For detailed breakdowns see our{" "}
          <Link href="/chaturbate-review" className="text-accent">
            Chaturbate review
          </Link>{" "}
          and{" "}
          <Link href="/bongacams-review" className="text-accent">
            BongaCams review
          </Link>
          , and the <Link href="/livejasmin-review" className="text-accent">LiveJasmin guide</Link>.
        </p>
      </section>
      <section className="live-panel directory-editorial space-y-3">
        <h2>Compare platforms by what you intend to use</h2>
        <p>Start with something you can check yourself. If you want to browse without creating an account, see what the provider lets you open before signing in. If you already follow several broadcasters, search their channel names and check whether they use the same platform. Someone who wants to discover unfamiliar rooms may care more about usable categories and clear listings than about following a specific account.</p>
        <p>Use the same device when comparing the platforms. Open a room, try the player and look for the controls you expect to use. Check whether it is easy to close the room, find its description and return to the provider’s listings. If you normally browse on mobile, this is more informative than judging the service from a desktop screenshot. Try more than one room because video and chat can differ from room to room.</p>
        <p>If paid features matter, check the total price in the platform’s checkout. A token bundle does not tell you by itself what a particular session will cost. Look at the room’s rate, the session terms and the smallest package that covers what you plan to use. If those details are difficult to find, pause before purchasing. Keep the platform’s own billing contact in mind rather than assuming a directory can reverse a charge.</p>
        <p>The links in this comparison can open partner rooms and may earn us commission. Read the individual guides for context, then use the live directory if you want to compare the channels available to you at the time. The right platform depends on the room, device and features you actually use.</p>
      </section>
    </article>
  );
}
