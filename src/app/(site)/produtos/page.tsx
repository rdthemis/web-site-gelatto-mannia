import Link from "next/link"
import { ProductCard } from "@/components/site/product-card"
import { SectionHeading } from "@/components/site/section-heading"
import { Reveal } from "@/components/site/reveal"
import { getCategorias, getProdutos } from "@/lib/queries"
import { cn } from "@/lib/utils"

export const metadata = { title: "Sabores" }

const pill = "filter-btn rounded-full px-6 py-2 font-semibold shadow-sm"

export default async function ProdutosPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>
}) {
  const { categoria } = await searchParams
  const [categorias, produtos] = await Promise.all([getCategorias(), getProdutos(categoria)])

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeading
        as="h1"
        eyebrow="Catálogo"
        title="Todos os sabores"
        description="Potes, picolés, açaí e milkshakes. Escolha uma categoria para filtrar."
        testId="produtos-title"
      />

      <div className="mb-12 flex flex-wrap justify-center gap-3" data-testid="category-filters">
        <Link
          href="/produtos"
          data-testid="filter-todos"
          className={cn(pill, !categoria ? "bg-royal text-white" : "bg-white text-royal hover:bg-dourado/20")}
        >
          Todos
        </Link>
        {categorias.map((cat) => (
          <Link
            key={cat.id}
            href={`/produtos?categoria=${cat.slug}`}
            data-testid={`filter-${cat.slug}`}
            className={cn(pill, categoria === cat.slug ? "bg-royal text-white" : "bg-white text-royal hover:bg-dourado/20")}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {produtos.length === 0 ? (
        <p className="rounded-3xl border-2 border-dashed border-dourado/30 p-12 text-center text-grafite">
          Nenhum produto nesta categoria por enquanto.
        </p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" data-testid="products-grid">
          {produtos.map((produto, i) => (
            <Reveal key={produto.id} delay={(i % 3) * 100}>
              <ProductCard produto={produto} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  )
}
