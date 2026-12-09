const BASE = (process.env.NEXT_PUBLIC_MEDIA_URL ?? "").replace(/\/$/, "")
const TRANSFORMA = process.env.NEXT_PUBLIC_MEDIA_TRANSFORM === "true"

export const LARGURAS = {
  thumb: 300,
  card: 600,
  hero: 1200,
} as const

type NomeLargura = keyof typeof LARGURAS

export function mediaUrl(key: string, largura?: NomeLargura, quality = 78) {
  if (!key) return ""
  if (key.startsWith("http")) return key

  const direto = BASE ? `${BASE}/${key}` : `/${key}`
  if (!largura || !TRANSFORMA) return direto

  const width = LARGURAS[largura]
  return `${BASE}/cdn-cgi/image/width=${width},quality=${quality},format=auto,fit=cover/${key}`
}