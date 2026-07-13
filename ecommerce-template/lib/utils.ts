/**
 * Formatea un precio guardado en centavos a texto legible.
 * Ej: formatPrice(29900, "MXN") -> "$299.00"
 */
export function formatPrice(amountInCents: number, currency: string = "MXN") {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency,
  }).format(amountInCents / 100);
}

export function slugify(text: string) {
  return text
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}
