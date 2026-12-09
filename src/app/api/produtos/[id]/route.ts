import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/guard"
import { productSchema } from "@/lib/validators"

type Contexto = { params: Promise<{ id: string }> }

export async function PATCH(request: Request, { params }: Contexto) {
  const user = await requireAdmin()
  if (!user) return NextResponse.json({ error: "Não autorizado" }, { status: 401 })

  const { id } = await params
  const parsed = productSchema.partial().safeParse(await request.json())
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 })
  }

  const { images, ...dados } = parsed.data

  await prisma.$transaction(async (tx) => {
    await tx.product.update({ where: { id }, data: dados })
    if (images) {
      await tx.productImage.deleteMany({ where: { productId: id } })
      if (images.length) {
        await tx.productImage.createMany({
          data: images.map((key, order) => ({ productId: id, key, order })),
        })
      }
    }
  })

  const produto = await prisma.product.findUnique({
    where: { id },
    include: { images: true, category: true },
  })

  return NextResponse.json({ produto })
}

export async function DELETE(_request: Request, { params }: Contexto) {
  const user = await requireAdmin()
  if (!user) return NextResponse.json({ error: "Não autorizado" }, { status: 401 })

  const { id } = await params
  await prisma.product.delete({ where: { id } })
  return NextResponse.json({ ok: true })
}