/**
 * Copia de las propiedades publicadas, para que la web siga mostrando el
 * catálogo y las fichas cuando la API no responde. Solo se usa como respaldo:
 * en cuanto la API vuelve, manda la API.
 */
import snapshot from "@/data/catalog-snapshot.json"
import type { Property } from "@/lib/properties-api"

const PROPERTIES = (snapshot as { properties: Property[] }).properties

export function snapshotProperties(): Property[] {
  return PROPERTIES
}

/** Listado (sin el HTML del dossier, que solo hace falta en la ficha). */
export function snapshotList(): Property[] {
  return PROPERTIES.map(({ description_html: _es, description_html_en: _en, ...rest }) => rest)
}

export function snapshotProperty(id: string): Property | null {
  return PROPERTIES.find((p) => p.id === id || p.dossier_slug === id) ?? null
}
