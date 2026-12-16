import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { ContactForm } from "@/components/site/contact-form"
import { SectionHeading } from "@/components/site/section-heading"
import { Reveal } from "@/components/site/reveal"

export const metadata = { title: "Contato" }

const infos = [
  { icon: MapPin, titulo: "Endereço", valor: "Rua das Palmeiras, 248, Centro", cor: "bg-royal/10 group-hover:bg-royal" },
  { icon: Phone, titulo: "WhatsApp", valor: "(00) 00000-0000", cor: "bg-dourado/20 group-hover:bg-dourado", href: "https://wa.me/5500000000000" },
  { icon: Mail, titulo: "E-mail", valor: "contato@gelattomannia.com.br", cor: "bg-coral-suave/20 group-hover:bg-coral-suave", href: "mailto:contato@gelattomannia.com.br" },
  { icon: Clock, titulo: "Horário", valor: "Seg a Dom, 11h às 22h", cor: "bg-royal/10 group-hover:bg-royal" },
]

function InfoCard({ info }: { info: (typeof infos)[number] }) {
  const conteudo = (
    <>
      <span className={`grid size-12 shrink-0 place-items-center rounded-full transition-colors ${info.cor}`}>
        <info.icon className="size-5 text-royal transition-colors group-hover:text-white" />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-grafite">{info.titulo}</p>
        <p className="break-words text-sm font-bold text-royal">{info.valor}</p>
      </div>
    </>
  )
  const classe = "group flex items-center gap-4 rounded-2xl bg-white p-5 shadow-md transition-shadow hover:shadow-lg"
  const testId = `contact-info-${info.titulo.toLowerCase().replace(/[^a-z]/g, "")}`
  return info.href ? (
    <a href={info.href} target="_blank" rel="noreferrer" className={classe} data-testid={testId}>{conteudo}</a>
  ) : (
    <div className={classe} data-testid={testId}>{conteudo}</div>
  )
}

export default function ContatoPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeading
        as="h1"
        eyebrow="Fale conosco"
        title="Fala com a gente"
        description="Tem alguma dúvida ou sugestão? Estamos prontos para atendê-lo!"
        testId="contact-title"
      />

      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal className="glass-effect rounded-3xl p-8 shadow-xl">
          <ContactForm />
        </Reveal>

        <Reveal delay={200} className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {infos.map((info) => (
              <InfoCard key={info.titulo} info={info} />
            ))}
          </div>
          <div className="grid h-[250px] place-items-center rounded-2xl bg-gradient-to-br from-royal/5 to-dourado/10 shadow-[0_10px_40px_rgba(46,49,146,0.1)]">
            <div className="text-center">
              <MapPin className="mx-auto mb-3 size-12 text-royal" />
              <p className="font-semibold text-royal">Rua das Palmeiras, 248</p>
              <p className="text-sm text-grafite">Centro</p>
              <a
                href="https://maps.google.com/?q=Rua+das+Palmeiras+248+Centro"
                target="_blank"
                rel="noreferrer"
                data-testid="open-map-button"
                className="mt-4 inline-block rounded-lg border border-royal px-4 py-2 text-sm font-semibold text-royal transition-colors hover:bg-royal hover:text-white"
              >
                Ver no Google Maps
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
