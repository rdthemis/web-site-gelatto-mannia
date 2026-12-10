import Image from "next/image"
import { getGaleria } from "@/lib/queries"
import { mediaUrl } from "@/lib/media"
import { cn } from "@/lib/utils"

export const metadata = { title: "Galeria" }

export default async function GaleriaPage() {
  const itens = await getGaleria()

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-morango">Galeria</p>
      <h1 className="mt-3 font-display text-5xl font-extrabold text-chocolate">
        Um pouco do nosso dia
      </h1>

      {itens.length === 0 ? (
        <p className="mt-16 rounded-3xl border border-dashed border-border p-12 text-center text-muted-foreground">
          Nenhuma foto publicada ainda.
        </p>
      ) : (
        <div className="mt-10 grid auto-rows-[220px] grid-cols-2 gap-3 md:grid-cols-4">
          {itens.map((item) => (
            <figure
              key={item.id}
              className={cn(
                "group relative overflow-hidden rounded-3xl bg-secondary",
                item.tall && "row-span-2"
              )}
            >
              <Image
                src={mediaUrl(item.key, "card")}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-contain transition duration-500 group-hover:scale-105"
              />
              {item.caption && (
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-chocolate/80 to-transparent p-4 text-sm font-medium text-creme opacity-0 transition group-hover:opacity-100">
                  {item.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}
    </div>
  )
}