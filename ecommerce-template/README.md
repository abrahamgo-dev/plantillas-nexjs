# Plantilla de tienda en línea — Next.js

Base lista para construir una tienda ecommerce. Incluye catálogo, ficha de
producto, carrito con persistencia, y un flujo de checkout de ejemplo listo
para conectar a una pasarela de pago real.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** para estilos
- Carrito con **React Context** + `localStorage`
- Datos de productos "mock" en `data/products.ts` (fáciles de sustituir por
  una API, un CMS o una base de datos)

## Cómo arrancar

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Estructura del proyecto

```
app/
  page.tsx                 → Página de inicio
  categoria/[slug]/         → Listado por categoría
  product/[slug]/           → Ficha de producto
  cart/                    → Página de carrito completo
  checkout/                → Formulario de pago (maqueta)
  checkout/gracias/         → Confirmación de pedido
  api/checkout/route.ts     → Endpoint de ejemplo para conectar Stripe u otra pasarela
components/                → Header, Footer, tarjetas de producto, carrito, etc.
context/CartContext.tsx    → Estado global del carrito
data/products.ts           → Catálogo de ejemplo (reemplázalo por datos reales)
types/index.ts             → Tipos compartidos (Product, CartItem, etc.)
lib/utils.ts                → Formato de precios y utilidades
```

## Lo primero que vas a querer personalizar

1. **Marca y colores** — `tailwind.config.ts`, sección `colors` (`brand`,
   `accent`, `ink`, `paper`). También el nombre de la tienda en
   `components/Header.tsx`, `components/Footer.tsx` y `app/layout.tsx`.
2. **Tipografías** — `app/layout.tsx`, están usando Google Fonts
   (`Fraunces` y `Inter`). Cámbialas por las que quieras desde
   `next/font/google`.
3. **Catálogo de productos** — `data/products.ts`. Ahora mismo son datos de
   ejemplo. Cuando tengas tu backend, sustituye las funciones
   `getAllProducts`, `getProductBySlug`, etc. por llamadas reales (API,
   Shopify, Stripe Products, un CMS o tu propia base de datos).
4. **Pagos** — `app/checkout/page.tsx` es una maqueta funcional que no cobra
   de verdad. El endpoint `app/api/checkout/route.ts` trae comentado un
   ejemplo de integración con Stripe Checkout, listo para descomentar.
5. **Textos del hero e imágenes** — `app/page.tsx`.

## Ideas para siguientes pasos

- Conectar un backend real de inventario (tu propia API, Supabase, etc.)
- Agregar autenticación de usuarios (por ejemplo con NextAuth)
- Agregar búsqueda y filtros de productos
- Conectar analítica (Google Analytics, Plausible, etc.)
- Desplegar en Vercel: `vercel deploy` (o conectar el repositorio de git)

## Notas técnicas

- El carrito se guarda en `localStorage`, así que persiste entre sesiones
  del mismo navegador, pero no está sincronizado entre dispositivos. Si
  necesitas eso, conecta el carrito a tu backend y a una cuenta de usuario.
- Los precios se manejan en **centavos** (enteros) en todo el código para
  evitar errores de redondeo. `formatPrice()` en `lib/utils.ts` los
  convierte a texto legible.
- Las imágenes de ejemplo vienen de Unsplash. `next.config.js` ya permite
  cualquier dominio remoto (`hostname: "**"`) para que puedas usar tus
  propias URLs de imágenes sin configurar nada más; puedes restringirlo
  luego a tu CDN específico.
