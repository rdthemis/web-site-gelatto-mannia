import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/guard"
import { gallerySchema } from "@/lib/validators"
import { deleteObject } from "@/lib/s3"

type Contexto = { params: Promise<{ id: string }> }

export async function PATCH(request: Request, { params }: Contexto) {
  const user = await requireAdmin()
  if (!user) return NextResponse.json({ error: "Não autorizado" }, { status: 401 })

  const { id } = await params
  const parsed = gallerySchema.partial().safeParse(await request.json())
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 })
  }

  const item = await prisma.galleryItem.update({
    where: { id },
    data: { ...parsed.data, caption: parsed.data.caption || null },
  })

  return NextResponse.json({ item })
}

export async function DELETE(_request: Request, { params }: Contexto) {
  const user = await requireAdmin()
  if (!user) return NextResponse.json({ error: "Não autorizado" }, { status: 401 })

  const { id } = await params
  const item = await prisma.galleryItem.findUnique({ where: { id } })
  if (!item) return NextResponse.json({ error: "Item não encontrado" }, { status: 404 })

  try {
    await deleteObject(item.key)
  } catch {
    // se o arquivo já não existe no bucket, o registro ainda deve sair
  }

  await prisma.galleryItem.delete({ where: { id } })
  return NextResponse.json({ ok: true })
}