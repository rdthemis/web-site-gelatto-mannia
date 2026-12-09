import "server-only"
import type { Prisma } from "@prisma/client"
import { prisma } from "./prisma"

export type ProdutoComRelacoes = Prisma.ProductGetPayload<{
  include: { category: true; images: true }
}>

export async function getCategorias() {
  return prisma.category.findMany({ orderBy: { order: "asc" } })
}

export async function getProdutos(categoria?: string): Promise<ProdutoComRelacoes[]> {
  return prisma.product.findMany({
    where: {
      active: true,
      ...(categoria ? { category: { slug: categoria } } : {}),
    },
    include: {
      category: true,
      images: { orderBy: { order: "asc" } },
    },
    orderBy: [{ category: { order: "asc" } }, { order: "asc" }],
  })
}

export async function getProdutoPorSlug(slug: string) {
  return prisma.product.findFirst({
    where: { slug, active: true },
    include: { category: true, images: { orderBy: { order: "asc" } } },
  })
}

export async function getGaleria() {
  return prisma.galleryItem.findMany({
    where: { active: true },
    orderBy: { order: "asc" },
  })
}

export async function getCuriosidades() {
  return prisma.curiosity.findMany({
    where: { active: true },
    orderBy: { order: "asc" },
  })
}