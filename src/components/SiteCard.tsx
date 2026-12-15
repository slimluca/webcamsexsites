import Link from "next/link";
import type { AffiliateSite } from "@/lib/affiliates";
import AffiliateCta from "./AffiliateCta";
import PlatformLogo from "./PlatformLogo";

export default function SiteCard({
  site,
  categorySlug,
}: {
  site: AffiliateSite;
  categorySlug?: string;
}) {
  return (
    <article className="flex flex-col rounded-2xl border border-card-border bg-card p-5 shadow-sm transition hover:border-zinc-600">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <div className="mb-3"><PlatformLogo name={site.name as "Chaturbate" | "BongaCams" | "LiveJasmin"} /></div>
          <h3 className="text-lg font-bold">{site.name}</h3>
          <p className="mt-1 text-sm text-muted">{site.tagline}</p>
        </div>
      </div>
      <ul className="mb-4 flex flex-wrap gap-1.5">
        {site.highlights.map((h) => (
          <li
            key={h}
            className="rounded-full border border-card-border px-2.5 py-0.5 text-[11px] text-muted"
          >
            {h}
          </li>
        ))}
      </ul>
      <p className="mb-4 text-xs text-muted">
        Best for: <span className="text-foreground">{site.bestFor}</span>
      </p>
      <div className="mt-auto flex flex-wrap items-center gap-3">
        <AffiliateCta slug={site.slug} categorySlug={categorySlug} label={`Visit ${site.name}`} />
        <Link
          href={`/${site.slug}-review`}
          className="text-sm font-medium text-muted underline-offset-4 hover:text-foreground hover:underline"
        >
          Full review
        </Link>
      </div>
    </article>
  );
}
