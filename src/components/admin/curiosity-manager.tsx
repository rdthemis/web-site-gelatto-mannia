"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

type Item = {
  id: string
  title: string
  body: string
  icon: string
  order: number
  active: boolean
}

const vazio = { id: "", title: "", body: "", icon: "ice-cream", order: 0, active: true }

export function CuriosityManager({ itens }: { itens: Item[] }) {
  const router = useRouter()
  const [aberto, setAberto] = useState(false)
  const [form, setForm] = useState(vazio)
  const [salvando, setSalvando] = useState(false)

  const editando = Boolean(form.id)

  function abrirNovo() {
    setForm({ ...vazio, order: itens.length })
    setAberto(true)
  }

  function abrirEdicao(item: Item) {
    setForm({
      id: item.id,
      title: item.title,
      body: item.body,
      icon: item.icon,
      order: item.order,
      active: item.active,
    })
    setAberto(true)
  }

  async function salvar(event: React.FormEvent) {
    event.preventDefault()
    setSalvando(true)

    const resposta = await fetch(editando ? `/api/curiosidades/${form.id}` : "/api/curiosidades", {
      method: editando ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: form.title,
        body: form.body,
        icon: form.icon,
        order: form.order,
        active: form.active,
      }),
    })

    setSalvando(false)

    if (!resposta.ok) {
      const erro = await resposta.json().catch(() => ({}))
      toast.error(erro.error ?? "Erro ao salvar")
      return
    }

    toast.success(editando ? "Curiosidade atualizada" : "Curiosidade criada")
    setAberto(false)
    router.refresh()
  }

  async function excluir(id: string) {
    if (!confirm("Excluir esta curiosidade?")) return

    const resposta = await fetch(`/api/curiosidades/${id}`, { method: "DELETE" })
    if (!resposta.ok) {
      toast.error("Erro ao excluir")
      return
    }

    toast.success("Curiosidade excluída")
    router.refresh()
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">Curiosidades</h1>
          <p className="text-sm text-muted-foreground">{itens.length} itens cadastrados</p>
        </div>
        <Button onClick={abrirNovo} className="rounded-full">
          <Plus className="mr-2 size-4" /> Nova curiosidade
        </Button>
      </div>

      <div className="mt-8 space-y-3">
        {itens.map((item) => (
          <article key={item.id} className="rounded-2xl border bg-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-display text-lg font-bold">{item.title}</p>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{item.body}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={item.active ? "default" : "secondary"}>
                  {item.active ? "Visível" : "Oculta"}
                </Badge>
                <Button size="icon" variant="ghost" onClick={() => abrirEdicao(item)}>
                  <Pencil className="size-4" />
                </Button>
                <Button size="icon" variant="ghost" onClick={() => excluir(item.id)}>
                  <Trash2 className="size-4 text-destructive" />
                </Button>
              </div>
            </div>
          </article>
        ))}

        {itens.length === 0 && (
          <p className="rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">
            Nenhuma curiosidade cadastrada ainda.
          </p>
        )}
      </div>

      <Dialog open={aberto} onOpenChange={setAberto}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>{editando ? "Editar curiosidade" : "Nova curiosidade"}</DialogTitle>
          </DialogHeader>

          <form onSubmit={salvar} className="space-y-4">
            <div className="space-y-2">
              <Label>Título</Label>
              <Input
                required
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label>Texto</Label>
              <Textarea
                required
                rows={6}
                value={form.body}
                onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Ordem</Label>
                <Input
                  type="number"
                  value={form.order}
                  onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) }))}
                />
              </div>
              <div className="flex items-end pb-3">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={form.active}
                    onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked }))}
                  />
                  Visível no site
                </label>
              </div>
            </div>

            <Button type="submit" disabled={salvando} className="w-full rounded-full">
              {salvando ? "Salvando..." : "Salvar"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}