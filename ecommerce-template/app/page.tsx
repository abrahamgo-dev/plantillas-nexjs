import Link from "next/link";
import { getAllProducts, getFeaturedProducts } from "@/data/products";
import ProductGrid from "@/components/ProductGrid";

export default function HomePage() {
  const featured = getFeaturedProducts();
  const all = getAllProducts();

  return (
    <div>
      {/* Hero: reemplaza el texto e imagen por los de tu marca */}
      <section className="border-b border-line bg-brand text-paper">
        <div className="container-content grid gap-10 py-20 md:grid-cols-2 md:items-center md:py-28">
          <div>
            <p className="text-sm uppercase tracking-widest text-paper/70">
              Nueva colección
            </p>
            <h1 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              Piezas hechas con intención,
              <br /> pensadas para durar.
            </h1>
            <p className="mt-5 max-w-md text-paper/80">
              Escribe aquí la propuesta de valor de tu tienda: qué la hace
              distinta, quién la hace, o por qué existe.
            </p>
            <Link
              href="#destacados"
              className="mt-8 inline-block rounded-sm bg-paper px-6 py-3 text-sm font-medium text-ink transition hover:bg-paper/90"
            >
              Ver productos
            </Link>
          </div>
          <div className="hidden aspect-square rounded-sm bg-brand-light/40 md:block" />
        </div>
      </section>

      {featured.length > 0 && (
        <section id="destacados" className="container-content py-16">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-display text-2xl">Destacados</h2>
            <Link href="/categoria/todos" className="text-sm text-ink/60 hover:text-ink">
              Ver todo →
            </Link>
          </div>
          <ProductGrid products={featured} />
        </section>
      )}

      <section className="container-content py-16">
        <h2 className="mb-8 font-display text-2xl">Todos los productos</h2>
        <ProductGrid products={all} />
      </section>
    </div>
  );
}
