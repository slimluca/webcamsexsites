import LiveDirectory from "@/components/LiveDirectory";
import Link from "next/link";
import { categories } from "@/lib/categories";
import AffiliateCta from "@/components/AffiliateCta";

export default function HomePage() {
  return (
    <div className="space-y-14">
      <LiveDirectory home />
      <section className="live-panel directory-editorial">
        <h2>Explore the directory</h2>
        <p>Use the platform tabs to browse live rooms from the services you already know or compare the listings available across the directory. Each card shows the provider alongside the channel name so you can see where a link will take you. Availability changes as creators start and finish streaming.</p>
        <p>When you have a channel in mind, enter its name in the search box. If you prefer to browse, start with the category menu or choose a tag from the live listings. Tags come from the providers and can vary from one platform to another. If a filter comes back empty, try another platform or clear the filter to see what is online.</p>
        <p>The comparison guides below explain how the platforms differ, including how their public rooms and account options work. Some rooms may be unavailable in your location, and each platform sets its own access rules. Start with a category if you want to narrow the directory, or open the platform guides if you want to compare services before choosing a room.</p>
      </section>

      <section>
        <h2 className="mb-2 text-2xl font-bold">Browse by category</h2>
        <p className="mb-6 text-sm text-muted">
          Jump into niche live cam pages optimised for search intent.
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/cams/${cat.slug}`}
              className="rounded-xl border border-card-border bg-card px-4 py-4 text-center text-sm font-semibold transition hover:border-accent hover:bg-accent-soft"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-card-border bg-card p-6 sm:p-8">
        <h2 className="mb-3 text-xl font-bold">Quick picks</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-card-border p-4">
            <p className="mb-1 text-sm font-semibold">Best overall free cams</p>
            <p className="mb-3 text-xs text-muted">
              Huge public rooms and constant activity.
            </p>
            <AffiliateCta slug="chaturbate" label="Open Chaturbate" />
          </div>
          <div className="rounded-xl border border-card-border p-4">
            <p className="mb-1 text-sm font-semibold">Strong for Europe</p>
            <p className="mb-3 text-xs text-muted">
              Great model quality and private show tools.
            </p>
            <AffiliateCta slug="bongacams" label="Open BongaCams" />
          </div>
        </div>
      </section>

      <section className="prose-invert max-w-none space-y-3 text-sm leading-relaxed text-muted">
        <h2 className="text-xl font-bold text-foreground">
          How we rank webcam sites
        </h2>
        <p>
          We score platforms on free content quality, model variety, stream
          reliability, payment clarity, mobile experience, and support. Rankings
          are editorial and updated as platforms change. Affiliate relationships
          do not buy higher placement.
        </p>
        <p>
          Always use platforms that verify models are 18+. Read our{" "}
          <Link href="/affiliate-disclosure" className="text-accent">
            affiliate disclosure
          </Link>{" "}
          for how we make money.
        </p>
      </section>
    </div>
  );
}
