/**
 * Cliente API publico para el catalogo de oportunidades.
 * Solo lectura. Solo propiedades publicadas (el backend filtra por status="published").
 */

import { displayHorizon, displayPrice } from "@/lib/price"

const API_URL = process.env.NEXT_PUBLIC_API_URL || ""

/** Precio con moneda y horizonte legible, para todas las vistas públicas. */
export function presentable<T extends Pick<Property, "investment_range" | "horizon" | "location">>(p: T): T {
  return { ...p, investment_range: displayPrice(p.investment_range, p.location), horizon: displayHorizon(p.horizon) }
}

export type Property = {
  id: string
  title: string
  location: string
  asset_type: string
  investment_range: string
  horizon: string
  risk_notes: string
  description_html?: string | null
  /** Version en ingles del dossier; si falta, en ingles se muestra la española. */
  description_html_en?: string | null
  photos?: string[] | null
  video_url?: string | null
  dossier_slug?: string | null
  dossier_html_url?: string | null
  /** prime | value_add | development | commercial; null = sin clasificar */
  category?: string | null
}

export type PropertyListResponse = {
  properties: Property[]
  count: number
}

/** Un 404 de nuestra API trae {"detail": ...}; el de un servidor caído o un proxy, no. */
async function isApiNotFound(res: Response): Promise<boolean> {
  if (res.status !== 404) return false
  const body = (await res.clone().json().catch(() => null)) as { detail?: unknown } | null
  return !!body && typeof body === "object" && "detail" in body
}

/**
 * Pide a la API y, si no responde, a la copia del catálogo que sirve la propia
 * web (/api/snapshot/...). Así la web nunca se queda vacía por una caída del servidor.
 */
async function fetchWithSnapshot(path: string): Promise<Response> {
  try {
    const res = await fetch(`${API_URL}${path}`, { cache: "no-store" })
    if (res.ok || (await isApiNotFound(res))) return res
  } catch {
    // red caída o API sin configurar: se usa la copia
  }
  return fetch(`/api/snapshot${path}`, { cache: "no-store" })
}

export const fetcher = async (path: string): Promise<PropertyListResponse> => {
  const res = await fetchWithSnapshot(path)
  if (!res.ok) throw new Error(`Error ${res.status}`)
  const data = (await res.json()) as PropertyListResponse
  return { ...data, properties: (data.properties ?? []).map(presentable) }
}

export const propertyFetcher = async (path: string): Promise<Property> => {
  const res = await fetchWithSnapshot(path)
  if (!res.ok) {
    if (res.status === 404) throw new Error("NOT_FOUND")
    throw new Error(`Error ${res.status}`)
  }
  return presentable((await res.json()) as Property)
}

/**
 * Obtiene una ficha de dossier por su slug (enlace privado para compartir).
 * Uso en servidor: fetch directo a la API, sin pasar por SWR. Si la API no
 * responde, se usa la copia del catálogo.
 */
export async function getDossier(slug: string): Promise<Property | null> {
  try {
    const res = await fetch(`${API_URL}/properties/dossier/${slug}`, { cache: "no-store" })
    if (res.ok) return res.json()
    if (await isApiNotFound(res)) return null
  } catch {
    // API caída: copia
  }
  const { snapshotProperty } = await import("@/lib/catalog-snapshot")
  return snapshotProperty(slug)
}

/** Ficha desde la copia del catálogo (servidor), para cuando la API no responde. */
export async function getSnapshotProperty(id: string): Promise<Property | null> {
  const { snapshotProperty } = await import("@/lib/catalog-snapshot")
  const p = snapshotProperty(id)
  return p ? presentable(p) : null
}

/** Dossier en el idioma de la web; si no hay version en ese idioma, el español. */
export function dossierHtmlFor(property: Pick<Property, "description_html" | "description_html_en">, locale: string): string | null {
  if (locale.startsWith("en") && property.description_html_en) return property.description_html_en
  return property.description_html ?? null
}

/**
 * Propiedades publicadas para la portada (servidor). Se cachea 5 minutos:
 * al publicar una propiedad aparece en la portada sin desplegar nada.
 * Si la API falla, se usa la copia del catálogo.
 */
export async function getPublishedProperties(): Promise<Property[]> {
  try {
    const res = await fetch(`${API_URL}/properties`, { next: { revalidate: 300 } })
    if (res.ok) {
      const data = (await res.json()) as PropertyListResponse
      return (data.properties ?? []).map(presentable)
    }
  } catch {
    // API caída: copia
  }
  const { snapshotList } = await import("@/lib/catalog-snapshot")
  return snapshotList().map(presentable)
}
