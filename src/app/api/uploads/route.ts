import { NextResponse } from "next/server"
import { PutObjectCommand } from "@aws-sdk/client-s3"
import { randomUUID } from "crypto"
import { requireUser } from "@/lib/guard"
import { s3 } from "@/lib/s3"
import { mediaUrl } from "@/lib/media"

export const runtime = "nodejs"

const LIMITE = 25 * 1024 * 1024

export async function POST(request: Request) {
  try {
    const user = await requireUser()
    if (!user) return NextResponse.json({ error: "Não autorizado" }, { status: 401 })

    const faltando = ["S3_ENDPOINT", "S3_BUCKET", "S3_ACCESS_KEY_ID", "S3_SECRET_ACCESS_KEY"]
      .filter((chave) => !process.env[chave])

    if (faltando.length) {
      return NextResponse.json(
        { error: `Variáveis ausentes: ${faltando.join(", ")}` },
        { status: 500 }
      )
    }

    const form = await request.formData()
    const file = form.get("file")

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Arquivo ausente no FormData" }, { status: 400 })
    }
    if (file.size > LIMITE) {
      return NextResponse.json({ error: "Arquivo acima de 25MB" }, { status: 400 })
    }
    if (!file.type.startsWith("image/") && !file.type.startsWith("video/")) {
      return NextResponse.json({ error: "Envie apenas imagem ou vídeo" }, { status: 400 })
    }

    const extensao = (file.name.split(".").pop() ?? "jpg").toLowerCase()
    const pasta = file.type.startsWith("video/") ? "videos" : "produtos"
    const key = `${pasta}/${new Date().getFullYear()}/${randomUUID()}.${extensao}`

 await s3.send(
  new PutObjectCommand({
    Bucket: process.env.S3_BUCKET,
    Key: key,
    Body: Buffer.from(await file.arrayBuffer()),
    ContentType: file.type,
    CacheControl: "public, max-age=31536000, immutable",
  })
)   

    return NextResponse.json({ key, publicUrl: mediaUrl(key) }, { status: 201 })
  } catch (erro) {
    console.error("[api/uploads]", erro)
    const mensagem = erro instanceof Error ? erro.message : "Erro desconhecido no upload"
    return NextResponse.json({ error: mensagem }, { status: 500 })
  }
}