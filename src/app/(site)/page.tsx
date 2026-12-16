import Image from "next/image"
import Link from "next/link"
import { Leaf, HandHeart, Snowflake, ArrowRight } from "lucide-react"
import { Hero } from "@/components/site/hero"
import { ProductCard } from "@/components/site/product-card"
import { Reveal } from "@/components/site/reveal"
import { SectionHeading } from "@/components/site/section-heading"
import { CuriosityItem } from "@/components/site/curiosity-item"
import { GalleryLightbox } from "@/components/site/gallery-lightbox"
import { getCuriosidades, getGaleria, getProdutos } from "@/lib/queries"
import { mediaUrl } from "@/lib/media"

const diferenciais = [
  { icon: Leaf, titulo: "Ingredientes selecionados", texto: "Fruta de estação e leite de produtor local.", cor: "bg-dourado/20 text-dourado" },
.vscode  { icon: HandHeart, titulo: "Produção artesanal", texto: "Fornadas pequenas, feitas à mão.", cor: "bg-coral-suave/20 text-coral-suave" },
  { icon: Snowflake, titulo: "Feito com afeto", texto: "Cada sabor testado até ficar certo.", cor: "bg-royal/10 text-royal" },
]

export default async function HomePage() {
  const [produtos, galeria, curiosidades] = await Promise.all([
    getProdutos(),
    getGaleria(),
    getCuriosidades(),
  ])

  const destaques = produtos.slice(0, 6)
  const fotos = galeria.slice(0, 4)
  const recentes = [...galeria]
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 8)
    .map((item) => ({
      id: item.id,
      thumb: mediaUrl(item.key, "card"),
      full: mediaUrl(item.key, "hero"),
      alt: item.alt,
      caption: item.caption,
      tall: false,
    }))

  return (
    <>
      <Hero slides={galeria.slice(0, 3).map((g) => ({ key: g.key, alt: g.alt }))} />

      <section id="historia" className="scroll-mt-20 bg-creme-base py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-wider text-dourado">Nossa história</span>
            <h2 data-testid="about-title" className="mb-6 mt-2 text-3xl font-bold text-royal sm:text-4xl lg:text-5xl">
              Uma receita de família, servida gelada
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-grafite lg:text-lg">
              <p>
                A <strong className="text-royal">Gelatto Mannia</strong> começou numa cozinha pequena, com uma sorveteira
                antiga e uma caderneta de receitas escritas à mão. A ideia era simples: fazer sorvete com poucos
                ingredientes e muito cuidado, do jeito que a gente gosta de comer.
              </p>
              <p>
                Hoje produzimos todos os dias, em pequenas fornadas. Nada fica de um dia para o outro, e cada sabor passa
                pela mão de alguém antes de chegar ao balcão.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {diferenciais.map((item) => (
                <div key={item.titulo} className="flex items-start gap-3">
                  <span className={`grid size-12 shrink-0 place-items-center rounded-full ${item.cor}`}>
                    <item.icon className="size-6" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-royal">{item.titulo}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-grafite">{item.texto}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={200} className="relative">
            <div className="grid grid-cols-2 gap-4">
              {fotos.slice(0, 2).map((foto, index) => (
                <div
                  key={foto.id}
                  className={`relative aspect-[3/4] overflow-hidden rounded-3xl bg-white shadow-2xl ${index === 1 ? "mt-12" : ""}`}
                >
                  <Image src={mediaUrl(foto.key, "card")} alt={foto.alt} fill sizes="30vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-royal/30 to-transparent" />
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute -bottom-6 -left-6 size-32 rounded-full bg-dourado opacity-20 blur-2xl" />
            <div className="pointer-events-none absolute -right-6 -top-6 size-24 rounded-full bg-coral-suave opacity-20 blur-2xl" />
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Cardápio"
              title="Nossos sabores"
              description="Descubra nossa variedade de sabores artesanais, preparados diariamente com ingredientes frescos e selecionados."
              testId="flavors-title"
            />
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-testid="flavors-grid">
            {destaques.map((produto, i) => (
              <Reveal key={produto.id} delay={i * 100}>
                <ProductCard produto={produto} />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/produtos"
              data-testid="ver-todos-sabores"
              className="inline-flex items-center gap-2 rounded-full border-2 border-royal px-7 py-3 font-bold text-royal transition-colors hover:bg-royal hover:text-white"
            >
              Ver todos os sabores <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {recentes.length > 0 && (
        <section className="bg-creme-base py-20 lg:py-28" data-testid="home-gallery-section">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                align="left"
                eyebrow="Galeria"
                title="Momentos doces"
                description="As fotos mais recentes da nossa sorveteria. Toque em uma para ver em tela cheia."
                testId="home-gallery-title"
              />
              <Link
                href="/galeria"
                data-testid="home-gallery-ver-todas"
                className="-mt-6 mb-10 inline-flex items-center gap-2 rounded-full border-2 border-royal px-6 sm:mt-0 sm:mb-12 py-2.5 font-bold text-royal transition-colors hover:bg-royal hover:text-white"
              >
                Ver galeria completa <ArrowRight className="size-4" />
              </Link>
            </Reveal>
            <GalleryLightbox fotos={recentes} strip />
          </div>
        </section>
      )}

      {curiosidades.length > 0 && (
        <section className="bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow="Você sabia?"
                title="Coisas que a gente adora contar"
                description="Fatos curiosos sobre a história e os segredos do sorvete."
                testId="curiosities-title"
              />
            </Reveal>
            <div className="space-y-4" data-testid="curiosities-accordion">
              {curiosidades.slice(0, 4).map((item, i) => (
                <Reveal key={item.id} delay={i * 100}>
                  <CuriosityItem id={item.id} title={item.title} body={item.body} open={i === 0} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="relative overflow-hidden bg-royal py-20 lg:py-24">
        <div className="pointer-events-none absolute -left-16 top-0 size-72 rounded-full bg-dourado/25 blur-3xl" />
        <div className="pointer-events-none absolute -right-10 bottom-0 size-72 rounded-full bg-coral-suave/25 blur-3xl" />
        <Reveal className="relative mx-auto max-w-3xl px-4 text-center text-white">
          <span className="text-sm font-semibold uppercase tracking-wider text-dourado">Parcerias</span>
          <h2 className="mt-2 text-4xl font-bold lg:text-5xl">Quer vender Gelatto Mannia?</h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-white/85">
            Trabalhamos com revenda, eventos e parcerias para cafés e restaurantes. Vamos conversar sobre a melhor forma
            de levar nossos sabores até você.
          </p>
          <Link
            href="/parceiros"
            data-testid="cta-parceiro"
            className="btn-pulse mt-8 inline-block rounded-full bg-dourado px-8 py-4 font-bold text-royal transition-colors hover:bg-dourado-claro"
          >
            Quero ser parceiro
          </Link>
        </Reveal>
      </section>
    </>
  )
}
