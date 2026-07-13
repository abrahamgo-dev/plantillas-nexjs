export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number; // en centavos, para evitar errores de redondeo
  compareAtPrice?: number; // precio original si está en oferta
  currency: string; // ej. "MXN", "USD"
  images: string[];
  category: string;
  tags?: string[];
  stock: number;
  featured?: boolean;
  variants?: ProductVariant[];
};

export type ProductVariant = {
  id: string;
  name: string; // ej. "Talla"
  options: string[]; // ej. ["S", "M", "L"]
};

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  price: number;
  currency: string;
  image: string;
  quantity: number;
  selectedVariant?: string;
};

export type Category = {
  slug: string;
  name: string;
  description?: string;
};
