import Image from "next/image"
import Link from "next/link"
import { Leaf, HandHeart, Snowflake } from "lucide-react"
import { Hero } from "@/components/site/hero"
import { ProductCard } from "@/components/site/product-card"
import { getCuriosidades, getGaleria, getProdutos } from "@/lib/queries"
import { mediaUrl } from "@/lib/media"

export default async function HomePage() {
  const [produtos, galeria, curiosidades] = await Promise.all([
    getProdutos(),
    getGaleria(),
    getCuriosidades(),
  ])

  const destaques = produtos.slice(0, 6)
  const fotos = galeria.slice(0, 4)

  return (
    <>
      <Hero imagemKey={fotos[0]?.key} />

      <section id="historia" className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-morango">Nossa história</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-chocolate">
              Uma receita de família, servida gelada
            </h2>
            <p className="mt-5 leading-relaxed text-chocolate/75">
              A Gelatto Mannia começou numa cozinha pequena, com uma sorveteira antiga e uma caderneta
              de receitas escritas à mão. A ideia era simples: fazer sorvete com poucos ingredientes e
              muito cuidado, do jeito que a gente gosta de comer.
            </p>
            <p className="mt-4 leading-relaxed text-chocolate/75">
              Hoje produzimos todos os dias, em pequenas fornadas. Nada fica de um dia para o outro, e
              cada sabor passa pela mão de alguém antes de chegar ao balcão.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Leaf, titulo: "Ingredientes selecionados", texto: "Fruta de estação e leite de produtor local." },
                { icon: HandHeart, titulo: "Produção artesanal", texto: "Fornadas pequenas, feitas à mão." },
                { icon: Snowflake, titulo: "Feito com afeto", texto: "Cada sabor testado até ficar certo." },
              ].map((item) => (
                <div key={item.titulo} className="rounded-2xl bg-secondary p-4">
                  <item.icon className="size-6 text-morango" />
                  <p className="mt-3 font-display text-sm font-bold text-chocolate">{item.titulo}</p>
                  <p className="mt-1 text-xs leading-relaxed text-chocolate/60">{item.texto}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {fotos.slice(0, 2).map((foto, index) => (
              <div
                key={foto.id}
                className={`relative overflow-hidden rounded-3xl bg-secondary ${index === 1 ? "mt-10" : ""} aspect-[3/4]`}
              >
                <Image src={mediaUrl(foto.key)} alt={foto.alt} fill sizes="30vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/60 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-morango">Catálogo</p>
              <h2 className="mt-3 font-display text-4xl font-bold text-chocolate">Nossos sabores</h2>
            </div>
            <Link href="/produtos" className="rounded-full border-2 border-chocolate/15 px-6 py-2.5 text-sm font-semibold text-chocolate transition hover:border-chocolate/30">
              Ver tudo
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destaques.map((produto) => (
              <ProductCard key={produto.id} produto={produto} />
            ))}
          </div>
        </div>
      </section>

      {curiosidades.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-morango">Curiosidades</p>
          <h2 className="mt-3 font-display text-4xl font-bold text-chocolate">Coisas que a gente adora contar</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {curiosidades.slice(0, 4).map((item) => (
              <article key={item.id} className="rounded-3xl border border-border bg-card p-6">
                <span className="grid size-11 place-items-center rounded-full bg-secondary text-lg">🍦</span>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-chocolate">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="bg-gradient-to-r from-morango via-coral to-[#f7a86a] py-20">
        <div className="mx-auto max-w-3xl px-5 text-center text-white">
          <h2 className="font-display text-4xl font-extrabold">Quer vender Gelatto Mannia?</h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/90">
            Trabalhamos com revenda, eventos e parcerias para cafés e restaurantes. Vamos conversar sobre a
            melhor forma de levar nossos sabores até você.
          </p>
          <Link href="/parceiros" className="mt-8 inline-block rounded-full bg-white px-8 py-4 font-bold text-morango shadow-xl transition hover:-translate-y-0.5">
            Quero ser parceiro
          </Link>
        </div>
      </section>
    </>
  )
}