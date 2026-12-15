import LiveDirectory from "@/components/LiveDirectory";
import { affiliateSites, type AffiliateSite } from "@/lib/affiliates";
import { categories, type Category } from "@/lib/categories";
import SiteCard from "@/components/SiteCard";

export default function CategoryLanding({ category }: { category: Category }) {
  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Adult live cam category</p>
        <h1 className="text-3xl font-black tracking-tight">{category.name} Live Sex Cams</h1>
        <p className="max-w-2xl text-muted">{category.description}</p>
        <div className="flex flex-wrap gap-3 pt-1">
          {(["Chaturbate", "BongaCams", "LiveJasmin"] as const).map(provider => (
            <a key={provider} href={`/${category.slug}?platform=${provider.toLowerCase()}#live-title`}
              className="inline-flex items-center justify-center rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-hover">
              Browse {provider} rooms
            </a>
          ))}
        </div>
      </header>

      <LiveDirectory category={category.tag} categoryRoutes={categories.map(({ slug, tag }) => ({ slug, tag }))} />

      <section>
        <h2 className="mb-4 text-xl font-bold">Browse this category by platform</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {affiliateSites.map((site: AffiliateSite) => <SiteCard key={site.id} site={site} />)}
        </div>
      </section>

      <section className="live-panel space-y-4 text-base leading-relaxed text-muted">
        <h2 className="text-xl font-bold text-foreground">The mood of {category.name} live cams</h2>
        <p>{category.hook}</p>
        <h2 className="pt-3 text-xl font-bold text-foreground">What the {category.tag} cam tag means</h2>
        {category.editorial.slice(0, 1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <h2 className="pt-3 text-xl font-bold text-foreground">Find a live room that fits your style</h2>
        {category.editorial.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </section>
    </article>
  );
}
