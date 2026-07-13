import Image from "next/image";
import { notFound } from "next/navigation";
import { getAllProducts, getProductBySlug } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import AddToCartForm from "@/components/AddToCartForm";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const onSale =
    product.compareAtPrice && product.compareAtPrice > product.price;

  return (
    <div className="container-content py-12">
      <div className="grid gap-12 md:grid-cols-2">
        <div className="space-y-4">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-line">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
              priority
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.slice(1).map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-square overflow-hidden rounded-sm bg-line"
                >
                  <Image
                    src={img}
                    alt={`${product.name} ${i + 2}`}
                    fill
                    sizes="150px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-ink/40">
            {product.category}
          </p>
          <h1 className="mt-2 font-display text-3xl">{product.name}</h1>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-xl text-ink">
              {formatPrice(product.price, product.currency)}
            </span>
            {onSale && (
              <span className="text-ink/40 line-through">
                {formatPrice(product.compareAtPrice!, product.currency)}
              </span>
            )}
          </div>

          <p className="mt-6 text-sm leading-relaxed text-ink/70">
            {product.description}
          </p>

          <div className="mt-8">
            <AddToCartForm product={product} />
          </div>

          <p className="mt-6 text-xs text-ink/40">
            {product.stock > 0
              ? `${product.stock} disponibles`
              : "Sin existencias por el momento"}
          </p>
        </div>
      </div>
    </div>
  );
}
