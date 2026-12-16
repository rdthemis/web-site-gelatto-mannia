import Image from "next/image"
import Link from "next/link"
import { IceCream, Star } from "lucide-react"
import { mediaUrl } from "@/lib/media"
import type { ProdutoComRelacoes } from "@/lib/queries"

export function ProductCard({ produto }: { produto: ProdutoComRelacoes }) {
  const capa = produto.images[0]

  return (
    <Link
      href={`/produto/${produto.slug}`}
      data-testid={`product-card-${produto.slug}`}
      className="flavor-card group relative block rounded-2xl border border-dourado/10 bg-creme-base p-4 shadow-md hover:shadow-xl"
    >
      {produto.highlight && (
        <span className="absolute -right-3 -top-3 z-10 flex items-center gap-1 rounded-full bg-coral-suave px-3 py-1 text-xs font-bold text-white shadow">
          <Star className="size-3" /> {produto.highlight}
        </span>
      )}
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-br from-dourado/15 to-coral-suave/15">
        {capa ? (
          <Image
            src={mediaUrl(capa.key, "card")}
            alt={capa.alt ?? produto.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-contain transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="grid h-full place-items-center">
            <IceCream className="size-10 text-royal/40" />
          </div>
        )}
      </div>
      <div className="px-2 pb-2 pt-5">
        <p className="text-xs font-bold uppercase tracking-wider text-dourado">{produto.category.name}</p>
        <h3 className="mt-1.5 text-xl font-bold text-royal">{produto.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-grafite">{produto.description}</p>
        {produto.priceCents != null && (
          <p className="mt-3 font-serif text-lg font-bold text-royal">
            R$ {(produto.priceCents / 100).toFixed(2).replace(".", ",")}
          </p>
        )}
      </div>
    </Link>
  )
}
