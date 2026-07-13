"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { useCart } from "@/context/CartContext";
import { categories } from "@/data/products";

export default function Header() {
  const { totalItems, openCart } = useCart();
  const { data: session, status } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="container-content flex h-16 items-center justify-between">
        <Link
          href="/"
          className="font-display text-xl tracking-tight text-ink"
        >
          Nombre de tu marca
        </Link>

        <nav className="hidden gap-8 md:flex">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={cat.slug === "todos" ? "/" : `/categoria/${cat.slug}`}
              className="text-sm text-ink/70 transition hover:text-ink"
            >
              {cat.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {status === "authenticated" ? (
            <Link
              href="/cuenta"
              className="hidden text-sm text-ink/70 transition hover:text-ink sm:block"
            >
              {session.user?.name?.split(" ")[0] ?? "Mi cuenta"}
            </Link>
          ) : (
            <Link
              href="/login"
              className="hidden text-sm text-ink/70 transition hover:text-ink sm:block"
            >
              Iniciar sesión
            </Link>
          )}

          <button
            onClick={openCart}
            aria-label="Abrir carrito de compras"
            className="relative flex items-center gap-2 rounded-sm border border-ink/15 px-3 py-2 text-sm transition hover:border-ink/40"
          >
            Carrito
            {totalItems > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-xs font-medium text-white">
                {totalItems}
              </span>
            )}
          </button>

          <button
            className="md:hidden"
            aria-label="Abrir menú"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="block h-0.5 w-6 bg-ink mb-1.5" />
            <span className="block h-0.5 w-6 bg-ink mb-1.5" />
            <span className="block h-0.5 w-6 bg-ink" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-line px-6 pb-4 md:hidden">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={cat.slug === "todos" ? "/" : `/categoria/${cat.slug}`}
              className="py-2 text-sm text-ink/80"
              onClick={() => setMenuOpen(false)}
            >
              {cat.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
