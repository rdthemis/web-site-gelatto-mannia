import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { ContactForm } from "@/components/site/contact-form"

export const metadata = { title: "Contato" }

const infos = [
  { icon: MapPin, titulo: "Endereço", valor: "Rua das Palmeiras, 248, Centro" },
  { icon: Phone, titulo: "WhatsApp", valor: "(00) 00000-0000" },
  { icon: Mail, titulo: "E-mail", valor: "contato@gelattomannia.com.br" },
  { icon: Clock, titulo: "Horário", valor: "Seg a Dom, 11h às 22h" },
]

export default function ContatoPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-morango">Contato</p>
      <h1 className="mt-3 font-display text-5xl font-extrabold text-chocolate">Fala com a gente</h1>

      <div className="mt-12 grid gap-14 md:grid-cols-2">
        <div className="space-y-5">
          {infos.map((info) => (
            <div key={info.titulo} className="flex gap-4 rounded-2xl bg-secondary/60 p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-morango">
                <info.icon className="size-5" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-chocolate">{info.titulo}</p>
                <p className="mt-0.5 text-sm text-chocolate/70">{info.valor}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-border bg-card p-7">
          <ContactForm />
        </div>
      </div>
    </div>
  )
}