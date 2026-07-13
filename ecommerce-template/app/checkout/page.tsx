"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

/**
 * Este checkout es un ESQUELETO funcional sin cobro real.
 * Para procesar pagos de verdad, conecta una pasarela, por ejemplo:
 *
 * - Stripe Checkout: crea una sesión en una Route Handler
 *   (app/api/checkout/route.ts) usando la Stripe API y redirige
 *   al usuario a la URL que Stripe te devuelve.
 * - Mercado Pago / Conekta / PayPal: procedimiento similar, con
 *   su respectivo SDK del lado del servidor.
 *
 * La función handleSubmit de abajo es el lugar donde harías esa llamada.
 */
export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    // Aquí iría la llamada a tu Route Handler / pasarela de pago real.
    // Ejemplo:
    // const res = await fetch("/api/checkout", {
    //   method: "POST",
    //   body: JSON.stringify({ items }),
    // });
    // const { url } = await res.json();
    // window.location.href = url;

    await new Promise((r) => setTimeout(r, 600)); // simula una llamada de red
    clearCart();
    router.push("/checkout/gracias");
  }

  if (items.length === 0) {
    return (
      <div className="container-content py-24 text-center">
        <h1 className="font-display text-2xl">No hay nada que pagar todavía</h1>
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
      <h1 className="mb-8 font-display text-3xl">Pago</h1>

      <div className="grid gap-12 md:grid-cols-3">
        <form onSubmit={handleSubmit} className="space-y-6 md:col-span-2">
          <div>
            <h2 className="mb-4 text-sm font-medium text-ink">Contacto</h2>
            <input
              required
              type="email"
              placeholder="Correo electrónico"
              className="w-full rounded-sm border border-line px-4 py-3 text-sm"
            />
          </div>

          <div>
            <h2 className="mb-4 text-sm font-medium text-ink">Dirección de envío</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <input required placeholder="Nombre" className="rounded-sm border border-line px-4 py-3 text-sm" />
              <input required placeholder="Apellidos" className="rounded-sm border border-line px-4 py-3 text-sm" />
              <input required placeholder="Dirección" className="sm:col-span-2 rounded-sm border border-line px-4 py-3 text-sm" />
              <input required placeholder="Ciudad" className="rounded-sm border border-line px-4 py-3 text-sm" />
              <input required placeholder="Código postal" className="rounded-sm border border-line px-4 py-3 text-sm" />
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-medium text-ink">Pago</h2>
            <div className="rounded-sm border border-line p-4 text-sm text-ink/50">
              Aquí se integraría el widget de tu pasarela de pago
              (Stripe, Mercado Pago, etc.). Este formulario es solo una
              maqueta funcional.
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-sm bg-brand py-3 text-sm font-medium text-white transition hover:bg-brand-dark disabled:opacity-60"
          >
            {submitting ? "Procesando…" : `Pagar ${formatPrice(totalPrice)}`}
          </button>
        </form>

        <div className="h-fit rounded-sm border border-line p-6">
          <h2 className="mb-4 text-sm font-medium text-ink">Resumen</h2>
          <ul className="space-y-3">
            {items.map((item) => (
              <li
                key={`${item.productId}-${item.selectedVariant ?? ""}`}
                className="flex justify-between text-sm"
              >
                <span className="text-ink/70">
                  {item.name} × {item.quantity}
                </span>
                <span className="text-ink">
                  {formatPrice(item.price * item.quantity, item.currency)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-line pt-4 text-sm font-medium">
            <span>Total</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
