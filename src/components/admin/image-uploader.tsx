"use client"

import { useState } from "react"
import Image from "next/image"
import { Loader2, Upload, X } from "lucide-react"
import { toast } from "sonner"
import { mediaUrl } from "@/lib/media"

type Props = {
  value: string[]
  onChange: (keys: string[]) => void
  max?: number
}

export function ImageUploader({ value, onChange, max = 4 }: Props) {
  const [enviando, setEnviando] = useState(false)

  async function upload(file: File) {
    setEnviando(true)
    try {
      const body = new FormData()
      body.append("file", file)

      const resposta = await fetch("/api/uploads", { method: "POST", body })

      if (!resposta.ok) {
        const erro = await resposta.json().catch(() => ({}))
        throw new Error(erro.error ?? "Falha no upload")
      }

      const { key } = await resposta.json()
      onChange([...value, key])
      toast.success("Arquivo enviado")
    } catch (erro) {
      toast.error(erro instanceof Error ? erro.message : "Erro no upload")
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        {value.map((key) => (
          <div key={key} className="relative size-24 overflow-hidden rounded-xl border bg-secondary">
            <Image src={mediaUrl(key)} alt="" fill sizes="96px" className="object-cover" />
            <button
              type="button"
              onClick={() => onChange(value.filter((k) => k !== key))}
              className="absolute right-1 top-1 grid size-6 place-items-center rounded-full bg-chocolate/80 text-white"
              aria-label="Remover arquivo"
            >
              <X className="size-3.5" />
            </button>
          </div>
        ))}

        {value.length < max && (
          <label className="grid size-24 cursor-pointer place-items-center rounded-xl border-2 border-dashed border-border text-muted-foreground transition hover:border-morango hover:text-morango">
            {enviando ? <Loader2 className="size-5 animate-spin" /> : <Upload className="size-5" />}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={enviando}
              onChange={(event) => {
                const file = event.target.files?.[0]
                if (file) void upload(file)
                event.target.value = ""
              }}
            />
          </label>
        )}
      </div>
      <p className="text-xs text-muted-foreground">
        Envio processado pelo servidor, sem depender de CORS do bucket.
      </p>
    </div>
  )
}