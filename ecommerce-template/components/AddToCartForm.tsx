"use client";

import { useState } from "react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";

export default function AddToCartForm({ product }: { product: Product }) {
  const { addItem, openCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>(
    product.variants?.[0]?.options[0]
  );

  const outOfStock = product.stock === 0;

  function handleAddToCart() {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      currency: product.currency,
      image: product.images[0],
      quantity,
      selectedVariant,
    });
    openCart();
  }

  return (
    <div className="space-y-6">
      {product.variants?.map((variant) => (
        <div key={variant.id}>
          <p className="mb-2 text-sm text-ink/70">{variant.name}</p>
          <div className="flex flex-wrap gap-2">
            {variant.options.map((option) => (
              <button
                key={option}
                onClick={() => setSelectedVariant(option)}
                className={`rounded-sm border px-4 py-2 text-sm transition ${
                  selectedVariant === option
                    ? "border-ink bg-ink text-paper"
                    : "border-line text-ink/70 hover:border-ink/40"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ))}

      <div className="flex items-center gap-4">
        <div className="flex items-center border border-line">
          <button
            className="px-3 py-2 text-sm"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Disminuir cantidad"
          >
            −
          </button>
          <span className="px-4 text-sm">{quantity}</span>
          <button
            className="px-3 py-2 text-sm"
            onClick={() => setQuantity((q) => q + 1)}
            aria-label="Aumentar cantidad"
          >
            +
          </button>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={outOfStock}
          className="flex-1 rounded-sm bg-brand py-3 text-sm font-medium text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-ink/20"
        >
          {outOfStock ? "Agotado" : "Agregar al carrito"}
        </button>
      </div>
    </div>
  );
}
