import { NextResponse } from "next/server"
import { snapshotList } from "@/lib/catalog-snapshot"

/** Respaldo del catálogo para el navegador cuando la API no responde. */
export function GET() {
  const properties = snapshotList()
  return NextResponse.json({ properties, count: properties.length })
}
