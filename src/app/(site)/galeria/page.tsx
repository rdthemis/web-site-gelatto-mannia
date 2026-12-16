import { SectionHeading } from "@/components/site/section-heading"
import { GalleryLightbox } from "@/components/site/gallery-lightbox"
import { getGaleria } from "@/lib/queries"
import { mediaUrl } from "@/lib/media"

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
        <GalleryLightbox
          fotos={itens.map((item) => ({
            id: item.id,
            thumb: mediaUrl(item.key, "card"),
            full: mediaUrl(item.key, "hero"),
            alt: item.alt,
            caption: item.caption,
            tall: item.tall,
          }))}
        />
      )}
    </div>
  )
}
