import { NextResponse } from "next/server"
import { requireUser } from "@/lib/guard"
import { presignUpload } from "@/lib/s3"
import { presignSchema } from "@/lib/validators"
import { mediaUrl } from "@/lib/media"
import { randomUUID } from "crypto"

const pastas: Record<string, string> = {
  "image/": "produtos",
}

export async function POST(request: Request) {
  const user = await requireUser()
  if (!user) return NextResponse.json({ error: "Não autorizado" }, { status: 401 })

  const body = await request.json()
  const parsed = presignSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 })
  }

  const { filename, contentType } = parsed.data
  const extensao = (filename.split(".").pop() ?? "jpg").toLowerCase()
  const pasta = contentType.startsWith("video/") ? "videos" : (pastas[contentType.split("/")[0] + "/"] ?? "produtos")
  const key = `${pasta}/${new Date().getFullYear()}/${randomUUID()}.${extensao}`

  const uploadUrl = await presignUpload(key, contentType)
  return NextResponse.json({ key, uploadUrl, publicUrl: mediaUrl(key) })
}