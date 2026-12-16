import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const dynamic = "force-dynamic"

export default async function AdminHome() {
  const [produtos, fotos, curiosidades, mensagens, parcerias] = await Promise.all([
    prisma.product.count(),
    prisma.galleryItem.count(),
    prisma.curiosity.count(),
    prisma.contactMessage.count({ where: { type: "CONTATO" } }),
    prisma.contactMessage.count({ where: { type: "PARCERIA" } }),
  ])

  const cards = [
    { titulo: "Produtos", valor: produtos, href: "/admin/produtos" },
    { titulo: "Fotos na galeria", valor: fotos, href: "/admin/galeria" },
    { titulo: "Curiosidades", valor: curiosidades, href: "/admin/curiosidades" },
    { titulo: "Mensagens de contato", valor: mensagens, href: "/admin/mensagens" },
    { titulo: "Pedidos de parceria", valor: parcerias, href: "/admin/mensagens" },
  ]


  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Visão geral</h1>
      <p className="text-sm text-muted-foreground">Tudo o que está publicado no site agora.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link key={card.titulo} href={card.href} data-testid={`admin-card-${card.href.split("/").pop()}`} className="block transition hover:-translate-y-0.5">
          <Card className="h-full rounded-2xl transition hover:shadow-md">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">{card.titulo}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-display text-3xl font-bold">{card.valor}</p>
            </CardContent>
          </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}