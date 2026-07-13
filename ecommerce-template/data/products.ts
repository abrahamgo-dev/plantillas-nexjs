import { Category, Product } from "@/types";

/**
 * Estos datos son de ejemplo (mock).
 * Reemplaza este archivo por llamadas a tu backend real:
 * - API propia (Next.js Route Handlers en app/api/*)
 * - Shopify Storefront API
 * - Stripe Products
 * - Un CMS (Sanity, Contentful, etc.)
 * - Una base de datos (Postgres, Supabase, PlanetScale, etc.)
 *
 * Mientras tanto, todo el sitio funciona con estos datos locales.
 */

export const categories: Category[] = [
  { slug: "todos", name: "Todos" },
  { slug: "hogar", name: "Hogar" },
  { slug: "accesorios", name: "Accesorios" },
  { slug: "tecnologia", name: "Tecnología" },
];

export const products: Product[] = [
  {
    id: "1",
    slug: "taza-ceramica-artesanal",
    name: "Taza de cerámica artesanal",
    description:
      "Taza hecha a mano en cerámica de alta temperatura. Cada pieza es única, con pequeñas variaciones de esmaltado que la hacen irrepetible. Capacidad de 350 ml, apta para microondas y lavavajillas.",
    price: 29900,
    compareAtPrice: 34900,
    currency: "MXN",
    images: [
      "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800&q=80",
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80",
    ],
    category: "hogar",
    tags: ["cerámica", "artesanal"],
    stock: 18,
    featured: true,
    variants: [{ id: "v1", name: "Color", options: ["Arena", "Verde", "Negro"] }],
  },
  {
    id: "2",
    slug: "bolso-tejido-mano",
    name: "Bolso tejido a mano",
    description:
      "Bolso tejido con fibras naturales, forro interior de algodón y cierre de madera. Ideal para el día a día. Medidas: 32 x 28 x 12 cm.",
    price: 89900,
    currency: "MXN",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
    ],
    category: "accesorios",
    tags: ["tejido", "bolso"],
    stock: 7,
    featured: true,
  },
  {
    id: "3",
    slug: "lampara-mesa-minimalista",
    name: "Lámpara de mesa minimalista",
    description:
      "Lámpara de mesa con estructura de roble y pantalla de lino. Luz cálida regulable. Incluye foco LED de bajo consumo.",
    price: 129900,
    currency: "MXN",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80",
    ],
    category: "hogar",
    tags: ["iluminación", "madera"],
    stock: 5,
    featured: false,
  },
  {
    id: "4",
    slug: "audifonos-inalambricos",
    name: "Audífonos inalámbricos",
    description:
      "Audífonos con cancelación activa de ruido, 30 horas de batería y estuche de carga rápida. Bluetooth 5.3.",
    price: 149900,
    compareAtPrice: 179900,
    currency: "MXN",
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
    ],
    category: "tecnologia",
    tags: ["audio", "bluetooth"],
    stock: 24,
    featured: true,
  },
  {
    id: "5",
    slug: "cinturon-piel-natural",
    name: "Cinturón de piel natural",
    description:
      "Cinturón de piel curtida al vegetal, hebilla de latón macizo. Se oscurece y mejora con el uso.",
    price: 69900,
    currency: "MXN",
    images: [
      "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=800&q=80",
    ],
    category: "accesorios",
    tags: ["piel", "cinturón"],
    stock: 12,
  },
  {
    id: "6",
    slug: "set-organizadores-bambu",
    name: "Set de organizadores de bambú",
    description:
      "Set de 3 organizadores de bambú macizo para cocina o escritorio. Apilables y resistentes a la humedad.",
    price: 49900,
    currency: "MXN",
    images: [
      "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=800&q=80",
    ],
    category: "hogar",
    tags: ["bambú", "organización"],
    stock: 30,
  },
];

export function getAllProducts() {
  return products;
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug) ?? null;
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured);
}

export function getProductsByCategory(categorySlug: string) {
  if (categorySlug === "todos") return products;
  return products.filter((p) => p.category === categorySlug);
}

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug) ?? null;
}
