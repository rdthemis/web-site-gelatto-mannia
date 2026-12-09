import Link from "next/link"
import { ProductCard } from "@/components/site/product-card"
import { getCategorias, getProdutos } from "@/lib/queries"
import { cn } from "@/lib/utils"

export const metadata = { title: "Sabores" }

export default async function ProdutosPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>
}) {
  const { categoria } = await searchParams
  const [categorias, produtos] = await Promise.all([getCategorias(), getProdutos(categoria)])

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-morango">Catálogo</p>
      <h1 className="mt-3 font-display text-5xl font-extrabold text-chocolate">Todos os sabores</h1>
      <p className="mt-4 max-w-xl text-chocolate/70">
        Potes, picolés, açaí e milkshakes. Escolha uma categoria para filtrar.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          href="/produtos"
          className={cn(
            "rounded-full px-5 py-2.5 text-sm font-semibold transition",
            !categoria ? "bg-morango text-white" : "bg-secondary text-chocolate hover:bg-secondary/70"
          )}
        >
          Todos
        </Link>
        {categorias.map((cat) => (
          <Link
            key={cat.id}
            href={`/produtos?categoria=${cat.slug}`}
            className={cn(
              "rounded-full px-5 py-2.5 text-sm font-semibold transition",
              categoria === cat.slug ? "bg-morango text-white" : "bg-secondary text-chocolate hover:bg-secondary/70"
            )}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {produtos.length === 0 ? (
        <p className="mt-16 rounded-3xl border border-dashed border-border p-12 text-center text-muted-foreground">
          Nenhum produto nesta categoria por enquanto.
        </p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {produtos.map((produto) => (
            <ProductCard key={produto.id} produto={produto} />
          ))}
        </div>
      )}
    </div>
  )
}