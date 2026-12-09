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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ImageUploader } from "../image-uploader"
import { slugify } from "@/lib/utils"

type Categoria = { id: string; name: string }
type curiosidades = {
  id: string
  name: string
  slug: string
  description: string
  highlight: string | null
  priceCents: number | null
  categoryId: string
  active: boolean
  order: number
  images: { id: string; key: string }[]
}

const vazio = {
  id: "",
  name: "",
  slug: "",
  description: "",
  highlight: "",
  price: "",
  categoryId: "",
  active: true,
  order: 0,
  images: [] as string[],
}

export function CuriosidadesManager({
  Curiosidades,
  categorias,
}: {
  Curiosidades: curiosidades[]
  categorias: Categoria[]
}) {
  const router = useRouter()
  const [aberto, setAberto] = useState(false)
  const [form, setForm] = useState(vazio)
  const [salvando, setSalvando] = useState(false)

  const editando = Boolean(form.id)

  function abrirNovo() {
    setForm({ ...vazio, categoryId: categorias[0]?.id ?? "" })
    setAberto(true)
  }

  function abrirEdicao(curiosidades: curiosidades) {
    setForm({
      id: curiosidades.id,
      name: curiosidades.name,
      slug: curiosidades.slug,
      description: curiosidades.description,
      highlight: curiosidades.highlight ?? "",
      price: curiosidades.priceCents != null ? (curiosidades.priceCents / 100).toFixed(2) : "",
      categoryId: curiosidades.categoryId,
      active: curiosidades.active,
      order: curiosidades.order,
      images: curiosidades.images.map((i) => i.key),
    })
    setAberto(true)
  }

  async function salvar(event: React.FormEvent) {
    event.preventDefault()
    setSalvando(true)

    const payload = {
      name: form.name,
      slug: form.slug || slugify(form.name),
      description: form.description,
      highlight: form.highlight || null,
      priceCents: form.price ? Math.round(Number(form.price.replace(",", ".")) * 100) : null,
      categoryId: form.categoryId,
      active: form.active,
      order: form.order,
      images: form.images,
    }

    const resposta = await fetch(editando ? `/api/Curiosidades/${form.id}` : "/api/Curiosidades", {
      method: editando ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })

    setSalvando(false)

    if (!resposta.ok) {
      const erro = await resposta.json().catch(() => ({}))
      toast.error(erro.error ?? "Erro ao salvar")
      return
    }

    toast.success(editando ? "curiosidades atualizado" : "curiosidades criado")
    setAberto(false)
    router.refresh()
  }

  async function excluir(id: string) {
    if (!confirm("Excluir este curiosidades?")) return
    const resposta = await fetch(`/api/Curiosidades/${id}`, { method: "DELETE" })
    if (!resposta.ok) {
      toast.error("Erro ao excluir")
      return
    }
    toast.success("curiosidades excluído")
    router.refresh()
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">Curiosidades</h1>
          <p className="text-sm text-muted-foreground">{Curiosidades.length} itens cadastrados</p>
        </div>
        <Button onClick={abrirNovo} className="rounded-full">
          <Plus className="mr-2 size-4" /> Novo curiosidades
        </Button>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-secondary/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="p-4">curiosidades</th>
              <th className="p-4">Categoria</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {Curiosidades.map((curiosidades) => (
              <tr key={curiosidades.id} className="border-t">
                <td className="p-4">
                  <p className="font-semibold">{curiosidades.name}</p>
                  <p className="text-xs text-muted-foreground">/{curiosidades.slug}</p>
                </td>
                <td className="p-4">{categorias.find((c) => c.id === curiosidades.categoryId)?.name ?? "-"}</td>
                <td className="p-4">
                  <Badge variant={curiosidades.active ? "default" : "secondary"}>
                    {curiosidades.active ? "Ativo" : "Inativo"}
                  </Badge>
                </td>
                <td className="p-4">
                  <div className="flex justify-end gap-2">
                    <Button size="icon" variant="ghost" onClick={() => abrirEdicao(curiosidades)}>
                      <Pencil className="size-4" />
                    </Button>
                    <Button size="icon" variant="ghost" onClick={() => excluir(curiosidades.id)}>
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={aberto} onOpenChange={setAberto}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editando ? "Editar curiosidades" : "Novo curiosidades"}</DialogTitle>
          </DialogHeader>

          <form onSubmit={salvar} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Nome</Label>
                <Input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      name: e.target.value,
                      slug: f.id ? f.slug : slugify(e.target.value),
                    }))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Slug</Label>
                <Input required value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Descrição</Label>
              <Textarea
                required
                rows={3}
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label>Categoria</Label>
                <Select value={form.categoryId} onValueChange={(v) => setForm((f) => ({ ...f, categoryId: v ?? "" }))}>
                  <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                  <SelectContent>
                    {categorias.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Etiqueta</Label>
                <Input
                  placeholder="Mais pedido"
                  value={form.highlight}
                  onChange={(e) => setForm((f) => ({ ...f, highlight: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label>Preço (opcional)</Label>
                <Input
                  placeholder="18,90"
                  value={form.price}
                  onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Fotos</Label>
              <ImageUploader value={form.images} onChange={(keys) => setForm((f) => ({ ...f, images: keys }))} />
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked }))}
              />
              Visível no site
            </label>

            <Button type="submit" disabled={salvando} className="w-full rounded-full">
              {salvando ? "Salvando..." : "Salvar"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}