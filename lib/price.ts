/**
 * Presentación del precio y del horizonte de cada propiedad.
 *
 * En el panel a veces se guarda el precio como una cifra sola ("7.600.000")
 * o el horizonte como un número suelto ("8"). Aquí se completa la moneda
 * según el mercado y se ocultan los horizontes sin unidad, para que la web
 * nunca muestre datos a medias.
 */

const LATAM = ["venezuela", "caracas", "margarita", "nueva esparta", "mexico", "méxico", "tulum", "punta del este",
  "uruguay", "colombia", "panama", "panamá", "dominicana", "costa rica", "argentina", "chile", "peru", "perú",
  "brasil", "ecuador", "morrocoy", "baruta", "chacao", "la vega"]
const DUBAI = ["dubai", "dubái", "emirat", "uae", "abu dhabi"]

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()

export type Currency = "EUR" | "USD"

/** Moneda por defecto según dónde está el activo: Latinoamérica y Dubái en dólares; el resto en euros. */
export function defaultCurrency(location: string | null | undefined): Currency {
  const loc = norm(location ?? "")
  return [...LATAM, ...DUBAI].some((w) => loc.includes(norm(w))) ? "USD" : "EUR"
}

/** Moneda que indica el propio texto del precio, si la indica. */
export function currencyIn(range: string | null | undefined): Currency | null {
  if (!range) return null
  if (/€|\beur\b|euro/i.test(range)) return "EUR"
  if (/\$|\busd\b|us\$|dólar|dolar|dollar/i.test(range)) return "USD"
  return null
}

const BARE_NUMBER = /^\s*\d{1,3}([.,\s]\d{3})+\s*$|^\s*\d{4,}\s*$/

/** "7.600.000" -> "7.600.000 €" (o "USD 5.000.000" en Latinoamérica/Dubái). El resto, tal cual. */
export function displayPrice(range: string | null | undefined, location: string | null | undefined): string {
  const value = (range ?? "").trim()
  if (!value || !BARE_NUMBER.test(value)) return value
  const digits = value.replace(/\D/g, "")
  const formatted = Number(digits).toLocaleString("es-ES")
  return defaultCurrency(location) === "USD" ? `USD ${formatted}` : `${formatted} €`
}

/** Un horizonte sin unidad ("8") no se entiende: no se muestra. */
export function displayHorizon(horizon: string | null | undefined): string {
  const value = (horizon ?? "").trim()
  return /[a-zA-ZÀ-ÿ]/.test(value) ? value : ""
}
