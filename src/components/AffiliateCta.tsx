import Link from "next/link";

type Props = {
  slug: string;
  label?: string;
  className?: string;
  categorySlug?: string;
};

export default function AffiliateCta({
  slug,
  label = "Visit Site",
  className = "",
  categorySlug,
}: Props) {
  const href = categorySlug ? `/go/${slug}?category=${encodeURIComponent(categorySlug)}` : `/go/${slug}`;
  return (
    <Link
      href={href}
      rel="sponsored noopener noreferrer"
      target="_blank"
      className={`inline-flex items-center justify-center rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-hover ${className}`}
    >
      {label}
    </Link>
  );
}
