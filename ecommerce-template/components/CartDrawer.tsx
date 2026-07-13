"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, totalPrice } =
    useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Fondo oscuro */}
      <button
        aria-label="Cerrar carrito"
        onClick={closeCart}
        className="absolute inset-0 bg-ink/40"
      />

      {/* Panel */}
      <div className="relative flex h-full w-full max-w-md flex-col bg-paper shadow-xl">
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="font-display text-lg">Tu carrito</h2>
          <button
            onClick={closeCart}
            aria-label="Cerrar"
            className="text-sm text-ink/50 hover:text-ink"
          >
            Cerrar
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <p className="mt-10 text-center text-sm text-ink/50">
              Tu carrito está vacío.
            </p>
          ) : (
            <ul className="divide-y divide-line">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.selectedVariant ?? ""}`}
                  className="flex gap-4 py-5"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-sm bg-line">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex justify-between gap-2">
                      <div>
                        <p className="text-sm text-ink">{item.name}</p>
                        {item.selectedVariant && (
                          <p className="text-xs text-ink/50">
                            {item.selectedVariant}
                          </p>
                        )}
                      </div>
                      <p className="text-sm text-ink">
                        {formatPrice(item.price * item.quantity, item.currency)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-line">
                        <button
                          className="px-2 py-1 text-sm"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.quantity - 1,
                              item.selectedVariant
                            )
                          }
                          aria-label="Disminuir cantidad"
                        >
                          −
                        </button>
                        <span className="px-3 text-sm">{item.quantity}</span>
                        <button
                          className="px-2 py-1 text-sm"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.quantity + 1,
                              item.selectedVariant
                            )
                          }
                          aria-label="Aumentar cantidad"
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="text-xs text-ink/40 hover:text-ink"
                        onClick={() =>
                          removeItem(item.productId, item.selectedVariant)
                        }
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-line px-6 py-5">
            <div className="mb-4 flex justify-between text-sm">
              <span className="text-ink/60">Subtotal</span>
              <span className="text-ink">{formatPrice(totalPrice)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full rounded-sm bg-brand py-3 text-center text-sm font-medium text-white transition hover:bg-brand-dark"
            >
              Ir a pagar
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
