import { prisma } from "@/lib/prisma"
import { Badge } from "@/components/ui/badge"
import { formatDate } from "@/lib/utils"

export default async function AdminMensagensPage() {
  const mensagens = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 100 })

  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Mensagens</h1>
      <p className="text-sm text-muted-foreground">Contatos e pedidos de parceria recebidos.</p>

      <div className="mt-8 space-y-3">
        {mensagens.length === 0 && (
          <p className="rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">
            Nenhuma mensagem recebida ainda.
          </p>
        )}

        {mensagens.map((mensagem) => (
          <article key={mensagem.id} className="rounded-2xl border bg-card p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-semibold">{mensagem.subject}</p>
                <p className="text-xs text-muted-foreground">
                  {mensagem.name} · {mensagem.email}
                  {mensagem.phone ? ` · ${mensagem.phone}` : ""}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={mensagem.type === "PARCERIA" ? "default" : "secondary"}>
                  {mensagem.type === "PARCERIA" ? "Parceria" : "Contato"}
                </Badge>
                <span className="text-xs text-muted-foreground">{formatDate(mensagem.createdAt)}</span>
              </div>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm text-foreground/80">{mensagem.message}</p>
          </article>
        ))}
      </div>
    </div>
  )
}