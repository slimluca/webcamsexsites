import { permanentRedirect, notFound } from "next/navigation";
import { categories, canonicalCategorySlug, getCategoryBySlug } from "@/lib/categories";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return [...categories.map(({ slug }) => ({ category: slug })), { category: "milf" }];
}

export default async function LegacyCategoryRoute({ params }: Props) {
  const { category } = await params;
  const canonicalSlug = canonicalCategorySlug(category);
  if (!getCategoryBySlug(canonicalSlug)) notFound();
  permanentRedirect(`/${canonicalSlug}`);
}
