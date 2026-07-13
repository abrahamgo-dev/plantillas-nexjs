import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-ink text-paper">
      <div className="container-content grid gap-10 py-14 md:grid-cols-4">
        <div>
          <p className="font-display text-lg">Nombre de tu marca</p>
          <p className="mt-3 text-sm text-paper/60">
            Escribe aquí una frase corta sobre lo que hace especial a tu
            tienda.
          </p>
        </div>

        <div>
          <p className="text-sm font-medium text-paper/90">Tienda</p>
          <ul className="mt-3 space-y-2 text-sm text-paper/60">
            <li><Link href="/">Todos los productos</Link></li>
            <li><Link href="/categoria/hogar">Hogar</Link></li>
            <li><Link href="/categoria/accesorios">Accesorios</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium text-paper/90">Ayuda</p>
          <ul className="mt-3 space-y-2 text-sm text-paper/60">
            <li><Link href="/">Envíos y entregas</Link></li>
            <li><Link href="/">Devoluciones</Link></li>
            <li><Link href="/">Preguntas frecuentes</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium text-paper/90">Contacto</p>
          <ul className="mt-3 space-y-2 text-sm text-paper/60">
            <li>hola@tudominio.com</li>
            <li>+52 000 000 0000</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10 py-6">
        <p className="container-content text-xs text-paper/40">
          © {new Date().getFullYear()} Nombre de tu marca. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}
