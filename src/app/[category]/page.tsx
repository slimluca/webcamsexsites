import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import CategoryLanding from "@/components/CategoryLanding";
import { categories, canonicalCategorySlug, getCategoryBySlug } from "@/lib/categories";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return {
    ...buildMetadata({ title: `${category.name} Live Sex Cams`, description: category.description, path: `/${category.slug}` }),
    keywords: category.keywords,
  };
}

export default async function CategoryRoute({ params }: Props) {
  const { category: slug } = await params;
  const canonical = canonicalCategorySlug(slug);
  if (canonical !== slug) permanentRedirect(`/${canonical}`);
  const category = getCategoryBySlug(slug);
  if (!category) notFound();
  return <CategoryLanding category={category} />;
}
