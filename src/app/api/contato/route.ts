import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { contactSchema } from "@/lib/validators"

export async function POST(request: Request) {
  const parsed = contactSchema.safeParse(await request.json())
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 })
  }

  const { phone, ...resto } = parsed.data

  await prisma.contactMessage.create({
    data: { ...resto, phone: phone || null },
  })

  return NextResponse.json({ ok: true }, { status: 201 })
}