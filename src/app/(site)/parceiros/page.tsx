import { Handshake, PartyPopper, Store } from "lucide-react"
import { ContactForm } from "@/components/site/contact-form"
import { Reveal } from "@/components/site/reveal"

export const metadata = { title: "Seja parceiro" }

const tipos = [
  { icon: Store, label: "Revenda" },
  { icon: PartyPopper, label: "Eventos" },
  { icon: Handshake, label: "Cafés e restaurantes" },
]

export default function ParceirosPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <Reveal className="relative overflow-hidden rounded-3xl bg-royal p-10 text-white shadow-2xl md:p-14">
        <div className="pointer-events-none absolute -right-10 -top-10 size-56 rounded-full bg-dourado/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 left-10 size-44 rounded-full bg-coral-suave/30 blur-3xl" />
        <span className="relative text-sm font-semibold uppercase tracking-wider text-dourado">Parcerias</span>
        <h1 data-testid="parceiros-title" className="relative mt-2 text-4xl font-bold md:text-5xl">
          Seja nosso parceiro
        </h1>
        <p className="relative mt-4 max-w-xl leading-relaxed text-white/85">
          Revenda, eventos, cafés e restaurantes. Conte como você imagina a parceria e a gente monta uma proposta com o
          seu volume e a sua rotina.
        </p>
        <div className="relative mt-8 flex flex-wrap gap-3">
          {tipos.map((t) => (
            <span key={t.label} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
              <t.icon className="size-4 text-dourado" /> {t.label}
            </span>
          ))}
        </div>
      </Reveal>

      <Reveal delay={150} className="glass-effect mt-10 rounded-3xl p-7 shadow-xl md:p-10">
        <ContactForm tipo="PARCERIA" assuntoPadrao="Proposta de parceria" />
      </Reveal>
    </div>
  )
}
