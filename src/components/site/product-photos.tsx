"use client"

import Image from "next/image"
import { useState } from "react"
import { Expand, IceCream } from "lucide-react"
import { PhotoViewer, usePhotoViewer } from "@/components/site/photo-viewer"
import { cn } from "@/lib/utils"

type Foto = { id: string; thumb: string; full: string; alt: string }

export function ProductPhotos({ fotos }: { fotos: Foto[] }) {
  const [principal, setPrincipal] = useState(0)
  const { aberta, abrir, fechar, mover } = usePhotoViewer(fotos.length)

  if (fotos.length === 0) {
    return (
      <div className="relative grid aspect-square place-items-center overflow-hidden rounded-3xl bg-gradient-to-br from-dourado/15 to-coral-suave/15 shadow-2xl">
        <IceCream className="size-14 text-royal/40" />
      </div>
    )
  }

  const atual = fotos[principal]

  return (
    <>
      <button
        type="button"
        onClick={() => abrir(principal)}
        aria-label="Ver foto em tela cheia"
        data-testid="product-main-photo"
        className="group relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-3xl bg-white shadow-2xl"
      >
        <Image key={atual.id} src={atual.full} alt={atual.alt} fill priority sizes="(max-width: 768px) 100vw, 45vw" className="object-contain transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-royal/80 px-4 py-2 text-sm font-semibold text-white opacity-90 backdrop-blur-sm transition-opacity group-hover:opacity-100">
          <Expand className="size-4" /> Ampliar
        </span>
      </button>

      {fotos.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {fotos.map((foto, i) => (
            <button
              key={foto.id}
              type="button"
              onClick={() => setPrincipal(i)}
              aria-label={`Mostrar foto ${i + 1}`}
              data-testid={`product-thumb-${i}`}
              className={cn(
                "relative aspect-square overflow-hidden rounded-2xl bg-white shadow-md ring-2 transition-[box-shadow,transform] hover:-translate-y-0.5",
                principal === i ? "ring-dourado" : "ring-transparent"
              )}
            >
              <Image src={foto.thumb} alt={foto.alt} fill sizes="15vw" className="object-contain" />
            </button>
          ))}
        </div>
      )}

      <PhotoViewer fotos={fotos.map((f) => ({ ...f, caption: null }))} aberta={aberta} fechar={fechar} mover={mover} />
    </>
  )
}
