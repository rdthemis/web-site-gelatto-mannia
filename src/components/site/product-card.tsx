import Image from "next/image"
import Link from "next/link"
import { mediaUrl } from "@/lib/media"
import type { ProdutoComRelacoes } from "@/lib/queries"

export function ProductCard({ produto }: { produto: ProdutoComRelacoes }) {
  const capa = produto.images[0]

  return (
    <Link
      href={`/produto/${produto.slug}`}
      className="group overflow-hidden rounded-3xl bg-card shadow-[0_12px_40px_-20px_rgba(74,44,42,0.35)] transition hover:-translate-y-1 hover:shadow-[0_20px_50px_-22px_rgba(160,60,70,0.45)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-creme to-secondary">
        {capa ? (
          <Image
            src={mediaUrl(capa.key, "card")}
            alt={capa.alt ?? produto.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-contain transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center text-xs font-medium text-chocolate/40">
            Foto em breve
          </div>
        )}
        {produto.highlight && (
          <span className="absolute left-4 top-4 rounded-full bg-morango px-3 py-1 text-xs font-semibold text-white">
            {produto.highlight}
          </span>
        )}
      </div>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-morango">
          {produto.category.name}
        </p>
        <h3 className="mt-1.5 font-display text-xl font-bold text-chocolate">{produto.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {produto.description}
        </p>
        {produto.priceCents != null && (
          <p className="mt-3 font-display text-lg font-bold text-chocolate">
            R$ {(produto.priceCents / 100).toFixed(2).replace(".", ",")}
          </p>
        )}
      </div>
    </Link>
  )
}