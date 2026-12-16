import Image from "next/image"
import { SectionHeading } from "@/components/site/section-heading"
import { Reveal } from "@/components/site/reveal"
import { getGaleria } from "@/lib/queries"
import { mediaUrl } from "@/lib/media"
import { cn } from "@/lib/utils"

export const metadata = { title: "Galeria" }

export default async function GaleriaPage() {
  const itens = await getGaleria()

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeading
        as="h1"
        eyebrow="Galeria"
        title="Um pouco do nosso dia"
        description="Conheça nosso universo de sabores através dessas imagens deliciosas."
        testId="gallery-title"
      />

      {itens.length === 0 ? (
        <p className="rounded-3xl border-2 border-dashed border-dourado/30 p-12 text-center text-grafite">
          Nenhuma foto publicada ainda.
        </p>
      ) : (
        <div className="grid auto-rows-[240px] grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4" data-testid="gallery-grid">
          {itens.map((item, i) => (
            <Reveal key={item.id} delay={(i % 4) * 80} className={cn(item.tall && "row-span-2")}>
              <figure className="group relative h-full cursor-pointer overflow-hidden rounded-2xl bg-white shadow-lg">
                <Image
                  src={mediaUrl(item.key, "card")}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-contain transition-transform duration-700 group-hover:scale-110"
                />
                <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-royal/70 via-transparent to-transparent p-5 font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {item.caption ?? item.alt}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  )
}
