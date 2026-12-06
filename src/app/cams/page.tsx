import LiveDirectory from "@/components/LiveDirectory";
import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/lib/categories";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Adult Live Cam Categories and Provider Tags",
  description:
    "Browse adult live webcam categories by provider tag, including MILFs, mature rooms, couples, Asian, fetish, HD and more. Each category has its own URL.",
  path: "/cams",
});

export default function CamsIndexPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-black tracking-tight">Adult Live Cam Categories</h1>
        <p className="max-w-2xl text-muted">
          Open a category to see its own live results and page. Category URLs use the provider tag where possible, for example <Link className="text-accent underline" href="/analgrannies">/analgrannies</Link>.
        </p>
      </header>
      <LiveDirectory categoryRoutes={categories.map(({ slug, tag }) => ({ slug, tag }))} />
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/${cat.slug}`}
            className="rounded-2xl border border-card-border bg-card p-5 transition hover:border-accent"
          >
            <h2 className="mb-2 text-lg font-bold">{cat.name}</h2>
            <p className="text-sm text-muted line-clamp-3">{cat.description}</p>
          </Link>
        ))}
      </div>
      <section className="live-panel directory-editorial">
        <h2>Choose a category by what you want to find</h2>
        <p>Start with the part of the listing that matters most to you. <Link href="/couples">Couples</Link> and <Link href="/group">Groups</Link> describe how rooms are listed when more than one person may be appearing. <Link href="/hd">HD</Link> is a stream quality label, while <Link href="/new">New</Link> reflects how the provider marks a listing. These are different ways to organise the directory. A room can qualify for several views when its provider supplies the corresponding information.</p>
        <p>Open the dedicated category page when you want to return to the same view another day. Bookmark that address for the category itself. The rooms you see on your next visit may change even though the page address stays the same. If you remember a channel name, use the search above to look for it directly. A name search is more useful than guessing what tag a broadcaster may have selected.</p>
        <h2>Understand why results differ between platforms</h2>
        <p>A category label depends on what a provider sends in its feed. Two platforms can use different terms for similar listings, and some may leave out a tag entirely. Try a broader neighbouring category if a specific one is empty. If you have also selected a platform or a gender, widen one filter at a time so you can see which choice is limiting the results. An empty view can mean that the feed has no matching listings for your current choices.</p>
        <p>Use the source room page to confirm details that matter to you, such as the language used in chat or who is appearing at that moment. A tag can help you find a room worth checking. The performer’s description and the platform’s own room controls give you the context before you join or use a paid feature.</p>
      </section>
    </div>
  );
}
