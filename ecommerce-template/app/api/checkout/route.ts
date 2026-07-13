import { NextRequest, NextResponse } from "next/server";

/**
 * Endpoint de ejemplo para crear una sesión de pago real.
 * Está desactivado por defecto: solo devuelve un error explicativo.
 *
 * Para activarlo con Stripe:
 * 1) npm install stripe
 * 2) Agrega STRIPE_SECRET_KEY a tu archivo .env.local
 * 3) Descomenta el código de abajo y bórralo el bloque NextResponse de error.
 */
export async function POST(req: NextRequest) {
  return NextResponse.json(
    {
      error:
        "Este endpoint es un placeholder. Conecta tu pasarela de pago (Stripe, Mercado Pago, etc.) aquí.",
    },
    { status: 501 }
  );

  // --- Ejemplo con Stripe ---
  // import Stripe from "stripe";
  // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  //
  // const { items } = await req.json();
  //
  // const session = await stripe.checkout.sessions.create({
  //   mode: "payment",
  //   line_items: items.map((item: any) => ({
  //     price_data: {
  //       currency: item.currency.toLowerCase(),
  //       product_data: { name: item.name },
  //       unit_amount: item.price,
  //     },
  //     quantity: item.quantity,
  //   })),
  //   success_url: `${req.nextUrl.origin}/checkout/gracias`,
  //   cancel_url: `${req.nextUrl.origin}/checkout`,
  // });
  //
  // return NextResponse.json({ url: session.url });
}
