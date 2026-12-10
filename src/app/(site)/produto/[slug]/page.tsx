import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getProdutoPorSlug } from "@/lib/queries"
import { mediaUrl } from "@/lib/media"

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const produto = await getProdutoPorSlug(slug)
  if (!produto) return { title: "Produto não encontrado" }

  return {
    title: produto.name,
    description: produto.description,
    openGraph: {
      title: produto.name,
      description: produto.description,
      images: produto.images[0] ? [mediaUrl(produto.images[0].key)] : undefined,
    },
  }
}

export default async function ProdutoPage({ params }: Props) {
  const { slug } = await params
  const produto = await getProdutoPorSlug(slug)
  if (!produto) notFound()

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2">
      <div className="space-y-4">
        <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-secondary">
          {produto.images[0] ? (
            <Image
              src={mediaUrl(produto.images[0].key, "hero")}
              alt={produto.images[0].alt ?? produto.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-contain"
            />
          ) : (
            <div className="grid h-full place-items-center text-sm text-chocolate/40">
              Foto em breve
            </div>
          )}
        </div>

        {produto.images.length > 1 && (
          <div className="grid grid-cols-3 gap-3">
            {produto.images.slice(1, 4).map((imagem) => (
              <div
                key={imagem.id}
                className="relative aspect-square overflow-hidden rounded-2xl bg-secondary"
              >
                <Image
                  src={mediaUrl(imagem.key, "thumb")}
                  alt={imagem.alt ?? produto.name}
                  fill
                  sizes="15vw"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <Link href="/produtos" className="text-sm font-semibold text-morango hover:underline">
          Voltar ao catálogo
        </Link>
        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-morango">
          {produto.category.name}
        </p>
        <h1 className="mt-2 font-display text-5xl font-extrabold text-chocolate">{produto.name}</h1>
        <p className="mt-5 leading-relaxed text-chocolate/75">{produto.description}</p>

        {produto.priceCents != null && (
          <p className="mt-6 font-display text-3xl font-bold text-chocolate">
            R$ {(produto.priceCents / 100).toFixed(2).replace(".", ",")}
          </p>
        )}

        <a
          href="https://wa.me/5500000000000"
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-block rounded-full bg-morango px-8 py-4 font-semibold text-white transition hover:bg-morango/90"
        >
          Pedir pelo WhatsApp
        </a>
      </div>
    </div>
  )
}