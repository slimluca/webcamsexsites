import LiveDirectory from "@/components/LiveDirectory";
import Link from "next/link";
import { categories } from "@/lib/categories";
import AffiliateCta from "@/components/AffiliateCta";

export default function HomePage() {
  return (
    <div className="space-y-14">
      <LiveDirectory home categoryRoutes={categories.map(({ slug, tag }) => ({ slug, tag }))} />
      <section className="live-panel directory-editorial">
        <h2>Find a live room</h2>
        <p>The live sex cams directory brings together listings from Chaturbate, BongaCams and LiveJasmin. Use All to browse across providers, or choose a platform tab when you want to stay with one service. Each card identifies its provider, so you can see where it leads before opening it. The directory shows women by default. The gender menu lets you switch to men, couples, trans or all listings.</p>
        <p>If you already know a channel name, enter it in the search box. Start with a distinctive part of the name if you are unsure of the spelling. When a search is empty, clear the selected tag and check which platform and gender are selected. Those choices narrow the results together. A room can also go offline between the time you see its listing and the time you open it.</p>
        <h2>Check the room before paying</h2>
        <p>Opening a card takes you to the platform that hosts the room. Read the room description there and check which features are included before you sign in or buy credits. Public viewing, sending a tip and starting a private session are separate choices. If you are comparing paid sessions, check whether the price is per minute and what the platform says about minimum charges. Keep payments on the provider’s site and use its support channels if you have a billing question.</p>
        <h2>Choose a starting point</h2>
        <p>Use the category grid below if you have a preference but no channel name. If you are choosing between services, start with our <Link href="/chaturbate-vs-bongacams">Chaturbate and BongaCams comparison</Link> or the <Link href="/livejasmin-review">LiveJasmin guide</Link>. Both are places to check what to look for before opening a room. Then return to the directory to see which listings are available to you.</p>
      </section>

      <section>
        <h2 className="mb-2 text-2xl font-bold">Browse by category</h2>
        <p className="mb-6 text-sm text-muted">
          Choose a category to open its filtered directory and guide.
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/${cat.slug}`}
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
            <p className="mb-1 text-sm font-semibold">Chaturbate</p>
            <p className="mb-3 text-xs text-muted">
              Open a current room through the Chaturbate feed.
            </p>
            <AffiliateCta slug="chaturbate" label="Open Chaturbate" />
          </div>
          <div className="rounded-xl border border-card-border p-4">
            <p className="mb-1 text-sm font-semibold">BongaCams</p>
            <p className="mb-3 text-xs text-muted">
              Open a current room through the BongaCams feed.
            </p>
            <AffiliateCta slug="bongacams" label="Open BongaCams" />
          </div>
        </div>
      </section>

      <section className="prose-invert max-w-none space-y-3 text-sm leading-relaxed text-muted">
        <h2 className="text-xl font-bold text-foreground">
          How to compare webcam platforms
        </h2>
        <p>
          Compare services using their live room feeds, available filters and
          the terms shown on each provider’s own site. Live room cards are
          sorted using provider-supplied audience or rating data where
          available. Some outgoing links are affiliate links, but commissions
          do not determine which room is shown first.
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
