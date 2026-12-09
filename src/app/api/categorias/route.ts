import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/guard"
import { categorySchema } from "@/lib/validators"

export async function GET() {
  const categorias = await prisma.category.findMany({ orderBy: { order: "asc" } })
  return NextResponse.json({ categorias })
}

export async function POST(request: Request) {
  const user = await requireAdmin()
  if (!user) return NextResponse.json({ error: "Não autorizado" }, { status: 401 })

  const parsed = categorySchema.safeParse(await request.json())
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 })
  }

  const categoria = await prisma.category.create({ data: parsed.data })
  return NextResponse.json({ categoria }, { status: 201 })
}
