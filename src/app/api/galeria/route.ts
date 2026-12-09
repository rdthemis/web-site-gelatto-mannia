import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/guard"
import { gallerySchema } from "@/lib/validators"

export async function GET() {
  const itens = await prisma.galleryItem.findMany({ orderBy: { order: "asc" } })
  return NextResponse.json({ itens })
}

export async function POST(request: Request) {
  const user = await requireAdmin()
  if (!user) return NextResponse.json({ error: "Não autorizado" }, { status: 401 })

  const parsed = gallerySchema.safeParse(await request.json())
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 })
  }

  const item = await prisma.galleryItem.create({
    data: { ...parsed.data, caption: parsed.data.caption || null },
  })
  return NextResponse.json({ item }, { status: 201 })
}