import { ContactForm } from "@/components/site/contact-form"

export const metadata = { title: "Seja parceiro" }

export default function ParceirosPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <div className="rounded-[2rem] bg-gradient-to-r from-morango via-coral to-[#f7a86a] p-10 text-white md:p-14">
        <h1 className="font-display text-4xl font-extrabold md:text-5xl">Seja nosso parceiro</h1>
        <p className="mt-4 max-w-xl leading-relaxed text-white/90">
          Revenda, eventos, cafés e restaurantes. Conte como você imagina a parceria e a gente monta uma
          proposta com o seu volume e a sua rotina.
        </p>
      </div>

      <div className="mt-10 rounded-3xl border border-border bg-card p-7 md:p-10">
        <ContactForm tipo="PARCERIA" assuntoPadrao="Proposta de parceria" />
      </div>
    </div>
  )
}