import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/lib/categories";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Live Sex Cam Categories — MILF, Asian, Couples & More",
  description:
    "Browse live sex cam categories: MILF, Asian, couples, mature, fetish, Italian, South Africa and more. Unique guides with free public room tips.",
  path: "/cams",
});

export default function CamsIndexPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-black tracking-tight">Live Sex Cam Categories</h1>
        <p className="max-w-2xl text-muted">
          Choose a niche for a focused guide. Each category page explains how to use the live directory’s platform tabs and tags to find free public rooms or private shows on Chaturbate, BongaCams and LiveJasmin.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/cams/${cat.slug}`}
            className="rounded-2xl border border-card-border bg-card p-5 transition hover:border-accent"
          >
            <h2 className="mb-2 text-lg font-bold">{cat.name}</h2>
            <p className="text-sm text-muted line-clamp-3">{cat.description}</p>
          </Link>
        ))}
      </div>
      <section className="space-y-3 text-sm leading-relaxed text-muted">
        <h2 className="text-xl font-bold text-foreground">How to use the categories</h2>
        <p>
          Every category page includes unique text about that niche, recommended platforms, and FAQs. The live directory (homepage) lets you filter by provider and search names. Tags come from the providers themselves — we do not invent model details or guarantee anyone is online.
        </p>
        <p>
          Public rooms on Chaturbate and BongaCams are free to watch. Private sex shows and tip-controlled actions cost tokens or credits. LiveJasmin is more premium and may restrict some content by country.
        </p>
      </section>
    </div>
  );
}
