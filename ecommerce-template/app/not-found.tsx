import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-content py-24 text-center">
      <h1 className="font-display text-3xl">Página no encontrada</h1>
      <p className="mt-4 text-ink/60">
        El producto o la página que buscas ya no está disponible.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-sm bg-brand px-6 py-3 text-sm font-medium text-white hover:bg-brand-dark"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
