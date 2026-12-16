import { prisma } from "@/lib/prisma"
import { GalleryManager } from "@/components/admin/gallery-manager"

export default async function AdminGaleriaPage() {
  const itens = await prisma.galleryItem.findMany({ orderBy: { order: "asc" } })
  return <GalleryManager itens={itens} />
}