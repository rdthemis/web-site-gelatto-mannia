import { SectionHeading } from "@/components/site/section-heading"
import { Reveal } from "@/components/site/reveal"
import { CuriosityItem } from "@/components/site/curiosity-item"
import { getCuriosidades } from "@/lib/queries"

export const metadata = { title: "Curiosidades" }

export default async function CuriosidadesPage() {
  const itens = await getCuriosidades()

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeading
        as="h1"
        eyebrow="Você sabia?"
        title="Histórias de sorvete"
        description="Descubra fatos interessantes sobre a história e os benefícios do sorvete."
        testId="curiosities-page-title"
      />

      <div className="space-y-4" data-testid="curiosities-list">
        {itens.map((item, i) => (
          <Reveal key={item.id} delay={Math.min(i, 5) * 80}>
            <CuriosityItem id={item.id} title={item.title} body={item.body} open={i === 0} />
          </Reveal>
        ))}
      </div>
    </div>
  )
}
