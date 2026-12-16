import { prisma } from "@/lib/prisma"
import { ProductManager } from "@/components/admin/product-manager"

export default async function AdminProdutosPage() {
  const [produtos, categorias] = await Promise.all([
    prisma.product.findMany({
      include: { images: { orderBy: { order: "asc" } } },
      orderBy: [{ order: "asc" }, { name: "asc" }],
    }),
    prisma.category.findMany({ orderBy: { order: "asc" } }),
  ])

  return <ProductManager produtos={produtos} categorias={categorias} />
}