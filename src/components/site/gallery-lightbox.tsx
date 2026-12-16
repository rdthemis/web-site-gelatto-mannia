"use client"

import Image from "next/image"
import { PhotoViewer, usePhotoViewer } from "@/components/site/photo-viewer"
import { Reveal } from "@/components/site/reveal"
import { cn } from "@/lib/utils"

type Foto = { id: string; thumb: string; full: string; alt: string; caption: string | null; tall: boolean }

export type { Foto }

export function GalleryLightbox({ fotos, strip = false }: { fotos: Foto[]; strip?: boolean }) {
  const { aberta, abrir, fechar, mover } = usePhotoViewer(fotos.length)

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
              onClick={() => abrir(i)}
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

      <PhotoViewer fotos={fotos} aberta={aberta} fechar={fechar} mover={mover} />
    </>
  )
}
