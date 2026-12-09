import { prisma } from "@/lib/prisma"
import { CuriosityManager } from "@/components/admin/curiosity-manager"

export default async function AdminCuriosidadesPage() {
  const itens = await prisma.curiosity.findMany({ orderBy: { order: "asc" } })
  return <CuriosityManager itens={itens} />
}