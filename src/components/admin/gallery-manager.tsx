"use client"

import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ImageUploader } from "./image-uploader"
import { mediaUrl } from "@/lib/media"

type Item = {
  id: string
  key: string
  alt: string
  caption: string | null
  tall: boolean
  order: number
  active: boolean
}

const vazio = { id: "", imagens: [] as string[], alt: "", caption: "", tall: false, order: 0, active: true }

export function GalleryManager({ itens }: { itens: Item[] }) {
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
      imagens: [item.key],
      alt: item.alt,
      caption: item.caption ?? "",
      tall: item.tall,
      order: item.order,
      active: item.active,
    })
    setAberto(true)
  }

  async function salvar(event: React.FormEvent) {
    event.preventDefault()

    if (!form.imagens[0]) {
      toast.error("Envie uma foto antes de salvar")
      return
    }

    setSalvando(true)

    const payload = {
      key: form.imagens[0],
      alt: form.alt,
      caption: form.caption || null,
      tall: form.tall,
      order: form.order,
      active: form.active,
    }

    const resposta = await fetch(editando ? `/api/galeria/${form.id}` : "/api/galeria", {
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

    toast.success(editando ? "Foto atualizada" : "Foto adicionada")
    setAberto(false)
    router.refresh()
  }

  async function excluir(id: string) {
    if (!confirm("Excluir esta foto da galeria? O arquivo também sai do bucket.")) return

    const resposta = await fetch(`/api/galeria/${id}`, { method: "DELETE" })
    if (!resposta.ok) {
      const erro = await resposta.json().catch(() => ({}))
      toast.error(erro.error ?? "Erro ao excluir")
      return
    }

    toast.success("Foto excluída")
    router.refresh()
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">Galeria</h1>
          <p className="text-sm text-muted-foreground">{itens.length} fotos publicadas</p>
        </div>
        <Button onClick={abrirNovo} className="rounded-full">
          <Plus className="mr-2 size-4" /> Nova foto
        </Button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {itens.map((item) => (
          <div key={item.id} className="overflow-hidden rounded-2xl border bg-card">
            <div className="relative aspect-square bg-secondary">
              <Image src={mediaUrl(item.key)} alt={item.alt} fill sizes="240px" className="object-cover" />
            </div>
            <div className="p-4">
              <p className="line-clamp-1 text-sm font-semibold">{item.alt}</p>
              <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
                {item.caption ?? "Sem legenda"}
              </p>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex gap-1">
                  <Badge variant={item.active ? "default" : "secondary"}>
                    {item.active ? "Visível" : "Oculta"}
                  </Badge>
                  {item.tall && <Badge variant="outline">Alta</Badge>}
                </div>
                <div className="flex gap-1">
                  <Button size="icon" variant="ghost" onClick={() => abrirEdicao(item)}>
                    <Pencil className="size-4" />
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => excluir(item.id)}>
                    <Trash2 className="size-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={aberto} onOpenChange={setAberto}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>{editando ? "Editar foto" : "Nova foto"}</DialogTitle>
          </DialogHeader>

          <form onSubmit={salvar} className="space-y-4">
            <div className="space-y-2">
              <Label>Foto</Label>
              <ImageUploader
                max={1}
                value={form.imagens}
                onChange={(keys) => setForm((f) => ({ ...f, imagens: keys }))}
              />
            </div>

            <div className="space-y-2">
              <Label>Texto alternativo</Label>
              <Input
                required
                placeholder="Sorvete de morango servido na casquinha"
                value={form.alt}
                onChange={(e) => setForm((f) => ({ ...f, alt: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label>Legenda (opcional)</Label>
              <Input
                placeholder="Fornada de sexta"
                value={form.caption}
                onChange={(e) => setForm((f) => ({ ...f, caption: e.target.value }))}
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
              <div className="flex flex-col justify-end gap-2 pb-1">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={form.tall}
                    onChange={(e) => setForm((f) => ({ ...f, tall: e.target.checked }))}
                  />
                  Ocupar duas linhas no mosaico
                </label>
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