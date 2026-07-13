"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="container-content py-24 text-center">
        <h1 className="font-display text-2xl">Tu carrito está vacío</h1>
        <Link
          href="/"
          className="mt-6 inline-block rounded-sm bg-brand px-6 py-3 text-sm font-medium text-white hover:bg-brand-dark"
        >
          Ver productos
        </Link>
      </div>
    );
  }

  return (
    <div className="container-content py-12">
      <h1 className="mb-8 font-display text-3xl">Tu carrito</h1>

      <div className="grid gap-12 md:grid-cols-3">
        <ul className="divide-y divide-line md:col-span-2">
          {items.map((item) => (
            <li
              key={`${item.productId}-${item.selectedVariant ?? ""}`}
              className="flex gap-4 py-6"
            >
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-sm bg-line">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between gap-2">
                  <div>
                    <Link href={`/product/${item.slug}`} className="text-sm text-ink hover:underline">
                      {item.name}
                    </Link>
                    {item.selectedVariant && (
                      <p className="text-xs text-ink/50">{item.selectedVariant}</p>
                    )}
                  </div>
                  <p className="text-sm text-ink">
                    {formatPrice(item.price * item.quantity, item.currency)}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center border border-line">
                    <button
                      className="px-3 py-1 text-sm"
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity - 1, item.selectedVariant)
                      }
                    >
                      −
                    </button>
                    <span className="px-4 text-sm">{item.quantity}</span>
                    <button
                      className="px-3 py-1 text-sm"
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity + 1, item.selectedVariant)
                      }
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="text-xs text-ink/40 hover:text-ink"
                    onClick={() => removeItem(item.productId, item.selectedVariant)}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="h-fit rounded-sm border border-line p-6">
          <div className="flex justify-between text-sm">
            <span className="text-ink/60">Subtotal</span>
            <span className="text-ink">{formatPrice(totalPrice)}</span>
          </div>
          <p className="mt-2 text-xs text-ink/40">
            Envío e impuestos se calculan en el pago.
          </p>
          <Link
            href="/checkout"
            className="mt-6 block w-full rounded-sm bg-brand py-3 text-center text-sm font-medium text-white hover:bg-brand-dark"
          >
            Ir a pagar
          </Link>
        </div>
      </div>
    </div>
  );
}
