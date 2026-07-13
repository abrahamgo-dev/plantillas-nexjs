import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";

export default function ProductCard({ product }: { product: Product }) {
  const onSale =
    product.compareAtPrice && product.compareAtPrice > product.price;

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-line">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {onSale && (
          <span className="absolute left-3 top-3 rounded-sm bg-accent px-2 py-1 text-xs font-medium text-ink">
            Oferta
          </span>
        )}
        {product.stock === 0 && (
          <span className="absolute left-3 top-3 rounded-sm bg-ink/80 px-2 py-1 text-xs font-medium text-paper">
            Agotado
          </span>
        )}
      </div>

      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm text-ink">{product.name}</h3>
          <p className="mt-1 text-xs uppercase tracking-wide text-ink/40">
            {product.category}
          </p>
        </div>
        <div className="text-right text-sm">
          <span className="text-ink">{formatPrice(product.price, product.currency)}</span>
          {onSale && (
            <span className="ml-2 text-ink/40 line-through">
              {formatPrice(product.compareAtPrice!, product.currency)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
