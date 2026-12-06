"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";

type CategoryNavItem = { slug: string; name: string; tag: string };

const primaryLinks = [
  { href: "/", label: "Home", icon: "⌂" },
  { href: "/cams", label: "Browse live", icon: "◉" },
  { href: "/hd", label: "HD rooms", icon: "▣" },
  { href: "/new", label: "New rooms", icon: "✦" },
  { href: "/cams", label: "All categories", icon: "▦" },
];

const guides = [
  { href: "/best-webcam-sites", label: "Best webcam sites" },
  { href: "/free-webcam-sex-sites", label: "Free cam guide" },
  { href: "/chaturbate-vs-bongacams", label: "Platform comparison" },
  { href: "/become-a-model", label: "Become a model" },
];

const platforms = [
  { href: "/chaturbate-review", label: "Chaturbate", mark: "C", detail: "Review & platform guide" },
  { href: "/bongacams-review", label: "BongaCams", mark: "B", detail: "Review & platform guide" },
  { href: "/livejasmin-review", label: "LiveJasmin", mark: "L", detail: "Review & platform guide" },
];

function NavLink({ href, children, active, className = "" }: {
  href: string; children: React.ReactNode; active: boolean; className?: string;
}) {
  return <Link href={href} aria-current={active ? "page" : undefined} className={`side-link${active ? " side-link-active" : ""} ${className}`}>{children}</Link>;
}

export default function DirectorySidebars({ categories }: { categories: CategoryNavItem[] }) {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const filteredCategories = useMemo(() => {
    const term = query.trim().toLowerCase();
    return categories.filter((item) => !term || item.name.toLowerCase().includes(term) || item.tag.toLowerCase().includes(term) || item.slug.includes(term));
  }, [categories, query]);

  const navigation = (searchId: string) => (
    <>
      <div className="side-section-title"><span>Explore</span><span className="side-eyebrow">DIRECTORY</span></div>
      <nav aria-label="Directory navigation" className="side-link-list">
        {primaryLinks.map(({ href, label, icon }) => <NavLink key={label} href={href} active={pathname === href || (href === "/" && pathname === "/")}>{<><span className="side-icon" aria-hidden="true">{icon}</span><span>{label}</span><span className="side-chevron" aria-hidden="true">›</span></>}</NavLink>)}
      </nav>
      <label className="side-search-label" htmlFor={searchId}>Find a category</label>
      <input id={searchId} className="side-category-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search categories…" />
      <div className="side-category-list" aria-live="polite">
        {filteredCategories.slice(0, query ? 12 : 6).map((item) => <NavLink key={item.slug} href={`/${item.slug}`} active={pathname === `/${item.slug}`}>{item.name}<span className="side-chevron" aria-hidden="true">›</span></NavLink>)}
        {filteredCategories.length === 0 && <p className="side-empty">No matching categories.</p>}
      </div>
      {!query && categories.length > 6 && <details className="side-more-categories"><summary>All {categories.length} categories <span aria-hidden="true">＋</span></summary><div className="side-category-list side-category-list-all">{categories.slice(6).map((item) => <NavLink key={item.slug} href={`/${item.slug}`} active={pathname === `/${item.slug}`}>{item.name}<span className="side-chevron" aria-hidden="true">›</span></NavLink>)}</div></details>}
      <div className="side-divider" />
      <p className="side-label">Guides & tools</p>
      <nav aria-label="Guides and tools" className="side-link-list side-compact-links">
        {guides.map(({ href, label }) => <NavLink key={href} href={href} active={pathname === href}>{label}<span className="side-chevron" aria-hidden="true">›</span></NavLink>)}
      </nav>
    </>
  );

  const platformContent = (
    <>
      <div className="side-section-title"><span>Platforms</span><span className="side-live-dot" aria-hidden="true" /></div>
      <p className="side-panel-copy">Choose a provider to read its guide and review.</p>
      <nav aria-label="Platform reviews" className="side-platform-list">
        {platforms.map(({ href, label, mark, detail }) => <NavLink key={href} href={href} active={pathname === href} className="side-platform-link"><span className="platform-monogram" aria-hidden="true">{mark}</span><span className="platform-link-copy"><strong>{label}</strong><small>{detail}</small></span><span className="side-chevron" aria-hidden="true">›</span></NavLink>)}
      </nav>
      <div className="side-divider" />
      <p className="side-label">More to explore</p>
      <nav aria-label="More directory guides" className="side-link-list side-compact-links">
        <NavLink href="/cams" active={pathname === "/cams"}>Browse every category<span className="side-chevron" aria-hidden="true">›</span></NavLink>
        <NavLink href="/affiliate-disclosure" active={pathname === "/affiliate-disclosure"}>How links work<span className="side-chevron" aria-hidden="true">›</span></NavLink>
      </nav>
      <div className="side-age-note"><span aria-hidden="true">18+</span><p>For adults only. Listings and availability come from the platforms and can change at any time.</p></div>
    </>
  );

  return (
    <>
      <div className="side-mobile-accordions">
        <details className="side-mobile-panel"><summary><span><span className="side-mobile-summary-icon">☰</span> Explore directory</span><span aria-hidden="true">＋</span></summary><div className="side-mobile-content">{navigation("mobile-category-search")}</div></details>
        <details className="side-mobile-panel"><summary><span><span className="side-mobile-summary-icon">◈</span> Platforms & guides</span><span aria-hidden="true">＋</span></summary><div className="side-mobile-content">{platformContent}</div></details>
      </div>
      <nav aria-label="Directory navigation" className="directory-nav live-panel side-desktop-left">{navigation("desktop-category-search")}</nav>
      <aside aria-label="Platforms and guides" className="live-panel side-desktop-right">{platformContent}</aside>
    </>
  );
}
