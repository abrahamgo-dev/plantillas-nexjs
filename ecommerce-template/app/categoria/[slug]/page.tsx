import { notFound } from "next/navigation";
import { categories, getCategoryBySlug, getProductsByCategory } from "@/data/products";
import ProductGrid from "@/components/ProductGrid";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export default function CategoryPage({
  params,
}: {
  params: { slug: string };
}) {
  const category = getCategoryBySlug(params.slug);
  if (!category) notFound();

  const products = getProductsByCategory(params.slug);

  return (
    <div className="container-content py-12">
      <h1 className="font-display text-3xl">{category.name}</h1>
      {category.description && (
        <p className="mt-2 max-w-xl text-ink/60">{category.description}</p>
      )}
      <div className="mt-8">
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
