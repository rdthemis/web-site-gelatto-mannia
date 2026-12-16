import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, MessageCircle } from "lucide-react"
import { ProductPhotos } from "@/components/site/product-photos"
import { getProdutoPorSlug } from "@/lib/queries"
import { mediaUrl } from "@/lib/media"
import { whatsappUrl } from "@/lib/loja"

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
    <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:gap-20 lg:px-8 lg:py-20">
      <div className="relative space-y-4">
        <div className="pointer-events-none absolute -left-6 -top-6 size-32 rounded-full bg-dourado opacity-20 blur-2xl" />
        <ProductPhotos
          fotos={produto.images.map((imagem) => ({
            id: imagem.id,
            thumb: mediaUrl(imagem.key, "thumb"),
            full: mediaUrl(imagem.key, "hero"),
            alt: imagem.alt ?? produto.name,
          }))}
        />
      </div>

      <div className="md:pt-6">
        <Link
          href="/produtos"
          data-testid="voltar-catalogo"
          className="inline-flex items-center gap-2 text-sm font-bold text-royal transition-colors hover:text-dourado"
        >
          <ArrowLeft className="size-4" /> Voltar ao catálogo
        </Link>
        <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-dourado">{produto.category.name}</p>
        <h1 data-testid="produto-nome" className="mt-2 text-4xl font-bold text-royal lg:text-5xl">
          {produto.name}
        </h1>
        {produto.highlight && (
          <span className="mt-4 inline-block rounded-full bg-coral-suave px-3 py-1 text-xs font-bold text-white">
            {produto.highlight}
          </span>
        )}
        <p className="mt-6 text-lg leading-relaxed text-grafite">{produto.description}</p>

        {produto.priceCents != null && (
          <p data-testid="produto-preco" className="mt-6 font-serif text-3xl font-bold text-royal">
            R$ {(produto.priceCents / 100).toFixed(2).replace(".", ",")}
          </p>
        )}

        <a
          href={whatsappUrl(`Olá! Tenho interesse no produto ${produto.name}.`)}
          target="_blank"
          rel="noreferrer"
          data-testid="pedir-whatsapp"
          className="btn-pulse mt-8 inline-flex items-center gap-2 rounded-full bg-dourado px-8 py-4 font-bold text-royal transition-colors hover:bg-dourado-claro"
        >
          <MessageCircle className="size-5" /> Pedir pelo WhatsApp
        </a>
      </div>
    </div>
  )
}
