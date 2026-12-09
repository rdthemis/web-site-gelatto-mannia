import { NextResponse } from "next/server"
import { requireAdmin } from "@/lib/guard"
import { deleteObject } from "@/lib/s3"

export async function POST(request: Request) {
  const user = await requireAdmin()
  if (!user) return NextResponse.json({ error: "Não autorizado" }, { status: 401 })

  const { key } = await request.json()
  if (typeof key !== "string" || !key) {
    return NextResponse.json({ error: "Chave inválida" }, { status: 400 })
  }

  await deleteObject(key)
  return NextResponse.json({ ok: true })
}