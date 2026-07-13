import Link from "next/link";

export default function ThankYouPage() {
  return (
    <div className="container-content py-24 text-center">
      <h1 className="font-display text-3xl">¡Gracias por tu compra!</h1>
      <p className="mx-auto mt-4 max-w-md text-ink/60">
        Tu pedido fue recibido. Te enviaremos un correo con los detalles
        y el número de seguimiento en cuanto salga tu paquete.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-sm bg-brand px-6 py-3 text-sm font-medium text-white hover:bg-brand-dark"
      >
        Seguir explorando
      </Link>
    </div>
  );
}
