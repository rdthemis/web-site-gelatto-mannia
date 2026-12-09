import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { requireUser } from "@/lib/guard"
import { productSchema } from "@/lib/validators"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const categoria = searchParams.get("categoria")

  const produtos = await prisma.product.findMany({
    where: { active: true, ...(categoria ? { category: { slug: categoria } } : {}) },
    include: { category: true, images: { orderBy: { order: "asc" } } },
    orderBy: [{ order: "asc" }],
  })

  return NextResponse.json({ produtos })
}

export async function POST(request: Request) {
  const user = await requireUser()
  if (!user) return NextResponse.json({ error: "Não autorizado" }, { status: 401 })

  const parsed = productSchema.safeParse(await request.json())
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 })
  }

  const { images, ...dados } = parsed.data

  const produto = await prisma.product.create({
    data: {
      ...dados,
      priceCents: dados.priceCents ?? null,
      highlight: dados.highlight || null,
      images: { create: images.map((key, index) => ({ key, order: index })) },
    },
    include: { images: true, category: true },
  })

  return NextResponse.json({ produto }, { status: 201 })
}