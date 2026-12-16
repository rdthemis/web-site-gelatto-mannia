"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { Reveal } from "@/components/site/reveal"
import { cn } from "@/lib/utils"

type Foto = { id: string; thumb: string; full: string; alt: string; caption: string | null; tall: boolean }

export type { Foto }

export function GalleryLightbox({ fotos, strip = false }: { fotos: Foto[]; strip?: boolean }) {
  const [aberta, setAberta] = useState<number | null>(null)
  const toqueX = useRef<number | null>(null)
  const total = fotos.length

  const fechar = useCallback(() => setAberta(null), [])
  const mover = useCallback(
    (passo: number) => setAberta((i) => (i === null ? i : (i + passo + total) % total)),
    [total]
  )

  useEffect(() => {
    if (aberta === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar()
      if (e.key === "ArrowRight") mover(1)
      if (e.key === "ArrowLeft") mover(-1)
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [aberta, fechar, mover])

  const atual = aberta !== null ? fotos[aberta] : null

  return (
    <>
      <div
        className={
          strip
            ? "-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-4 sm:scroll-px-6 lg:scroll-px-8 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
            : "grid auto-rows-[240px] grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4"
        }
        data-testid={strip ? "home-gallery-strip" : "gallery-grid"}
      >
        {fotos.map((item, i) => (
          <Reveal key={item.id} delay={(i % 4) * 80} className={cn(strip ? "h-72 w-60 shrink-0 snap-start sm:h-80 sm:w-72" : item.tall && "row-span-2")}>
            <button
              type="button"
              onClick={() => setAberta(i)}
              aria-label={`Abrir foto: ${item.alt}`}
              data-testid={`${strip ? "home-gallery" : "gallery"}-item-${i}`}
              className="group relative block h-full w-full cursor-zoom-in overflow-hidden rounded-2xl bg-white shadow-lg"
            >
              <Image
                src={item.thumb}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-contain transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 flex items-end bg-gradient-to-t from-royal/70 via-transparent to-transparent p-5 text-left font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {item.caption ?? item.alt}
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {atual && (
        <div
          role="dialog"
          aria-modal="true"
          data-testid="lightbox"
          className="lightbox-in fixed inset-0 z-[60] flex flex-col bg-black"
          onClick={fechar}
          onTouchStart={(e) => (toqueX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (toqueX.current === null) return
            const dx = e.changedTouches[0].clientX - toqueX.current
            if (Math.abs(dx) > 50) mover(dx < 0 ? 1 : -1)
            toqueX.current = null
          }}
        >
          <div className="flex items-center justify-between p-4 text-white">
            <span className="text-sm font-semibold text-white/70" data-testid="lightbox-counter">
              {aberta! + 1} / {total}
            </span>
            <button
              type="button"
              onClick={fechar}
              aria-label="Fechar"
              data-testid="lightbox-close"
              className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-dourado hover:text-royal"
            >
              <X className="size-6" />
            </button>
          </div>

          <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
            <Image key={atual.id} src={atual.full} alt={atual.alt} fill sizes="100vw" className="lightbox-img object-contain" />
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); mover(-1) }}
                aria-label="Foto anterior"
                data-testid="lightbox-prev"
                className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-dourado hover:text-royal md:left-6"
              >
                <ChevronLeft className="size-7" />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); mover(1) }}
                aria-label="Próxima foto"
                data-testid="lightbox-next"
                className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-dourado hover:text-royal md:right-6"
              >
                <ChevronRight className="size-7" />
              </button>
            </>
          )}

          <p className="p-5 text-center font-serif text-lg text-white" data-testid="lightbox-caption">
            {atual.caption ?? atual.alt}
          </p>
        </div>
      )}
    </>
  )
}
