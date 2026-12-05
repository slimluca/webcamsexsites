import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategoryBySlug } from "@/lib/categories";
import { affiliateSites } from "@/lib/affiliates";
import { buildMetadata } from "@/lib/seo";
import SiteCard from "@/components/SiteCard";
import AffiliateCta from "@/components/AffiliateCta";

type Props = { params: Promise<{ category: string }> };

export async function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) return {};
  return buildMetadata({
    title: cat.title,
    description: cat.description,
    path: `/cams/${cat.slug}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) notFound();

  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          Category
        </p>
        <h1 className="text-3xl font-black tracking-tight">{cat.title}</h1>
        <p className="max-w-2xl text-muted">{cat.description}</p>
        <div className="flex flex-wrap gap-3 pt-1">
          <AffiliateCta slug="chaturbate" label="Watch free on Chaturbate" />
          <AffiliateCta slug="bongacams" label="Watch free on BongaCams" />
        </div>
      </header>

      <section>
        <h2 className="mb-4 text-xl font-bold">Recommended platforms</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {affiliateSites.map((site, i) => (
            <SiteCard key={site.id} site={site} rank={i + 1} />
          ))}
        </div>
      </section>

      <section className="space-y-4 text-sm leading-relaxed text-muted">
        {cat.body.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </section>

      {cat.faqs && cat.faqs.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-foreground">Frequently asked questions</h2>
          <div className="space-y-4">
            {cat.faqs.map((faq, i) => (
              <div key={i} className="rounded-xl border border-card-border bg-card p-4">
                <h3 className="mb-2 font-semibold text-foreground">{faq.q}</h3>
                <p className="text-sm text-muted">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
