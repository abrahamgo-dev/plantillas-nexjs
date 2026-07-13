# Plantilla de tienda en línea — Next.js

Base lista para construir una tienda ecommerce. Incluye catálogo, ficha de
producto, carrito con persistencia, y un flujo de checkout de ejemplo listo
para conectar a una pasarela de pago real.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** para estilos
- Carrito con **React Context** + `localStorage`
- **NextAuth.js** para login con Google, correo+contraseña y enlace mágico
- **Prisma** + SQLite (local) como base de datos de usuarios
- Datos de productos "mock" en `data/products.ts` (fáciles de sustituir por
  una API, un CMS o una base de datos)

## Cómo arrancar

```bash
npm install
cp .env.example .env.local   # y completa las variables (ver abajo)
npx prisma db push           # crea la base de datos local (SQLite)
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Configurar el login (Google + correo)

El proyecto trae tres formas de iniciar sesión ya integradas en
`/login` y `/registro`. Cada una se activa con sus propias variables de
entorno en `.env.local` (mira `.env.example` para el detalle completo):

1. **Google** — crea credenciales OAuth en la
   [consola de Google Cloud](https://console.cloud.google.com/apis/credentials)
   y agrega `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`. La URI de
   redirección autorizada es `http://localhost:3000/api/auth/callback/google`
   en desarrollo (cámbiala por tu dominio real en producción).
2. **Enlace mágico por correo** (sin contraseña) — necesita un servidor
   SMTP en `EMAIL_SERVER` y `EMAIL_FROM`. Cualquier proveedor sirve
   (Resend, Postmark, SendGrid, o incluso Gmail con una contraseña de
   aplicación). Mientras no lo configures, ese botón no enviará el
   correo, pero el resto del sitio funciona igual.
3. **Correo + contraseña** — funciona de inmediato, no requiere SMTP.
   Las contraseñas se guardan con hash (`bcryptjs`), nunca en texto
   plano.

También necesitas `NEXTAUTH_SECRET` (genera uno con
`openssl rand -base64 32`) y `DATABASE_URL` (por defecto usa SQLite,
`file:./dev.db`, sin configuración extra).

`app/cuenta/page.tsx` es un ejemplo de página protegida: redirige a
`/login` si no hay sesión iniciada. Úsala como modelo para cualquier
otra ruta que quieras restringir (por ejemplo, historial de pedidos).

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
  login/                   → Inicio de sesión (Google, correo+contraseña, enlace mágico)
  registro/                → Registro con correo y contraseña
  cuenta/                  → Página de cuenta protegida (ejemplo de ruta con sesión)
  api/auth/[...nextauth]/   → Endpoints de NextAuth
  api/register/route.ts     → Crea usuarios con correo y contraseña
components/                → Header, Footer, tarjetas de producto, carrito, etc.
context/CartContext.tsx    → Estado global del carrito
data/products.ts           → Catálogo de ejemplo (reemplázalo por datos reales)
lib/auth.ts                 → Configuración de NextAuth (proveedores, callbacks)
lib/prisma.ts                → Cliente de Prisma
prisma/schema.prisma         → Modelos de base de datos (usuarios, cuentas, sesiones)
types/index.ts               → Tipos compartidos (Product, CartItem, etc.)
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
- Asociar los pedidos del checkout a la cuenta del usuario que inició sesión
- Agregar búsqueda y filtros de productos
- Conectar analítica (Google Analytics, Plausible, etc.)
- Desplegar en Vercel: `vercel deploy` (o conectar el repositorio de git).
  En producción, cambia la base de datos de SQLite a Postgres (ver
  `prisma/schema.prisma`) — SQLite no funciona bien en plataformas
  serverless con sistema de archivos efímero.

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
