import { NextResponse } from "next/server"
import { snapshotProperty } from "@/lib/catalog-snapshot"

/** Respaldo de una ficha para el navegador cuando la API no responde. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const property = snapshotProperty(id)
  if (!property) return NextResponse.json({ detail: "Not found" }, { status: 404 })
  return NextResponse.json(property)
}
