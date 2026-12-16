import Link from "next/link"
import { Heart, IceCreamBowl, MessageCircle } from "lucide-react"
import { LOJA, whatsappUrl } from "@/lib/loja"

const navegue = [
  { href: "/produtos", label: "Sabores" },
  { href: "/galeria", label: "Galeria" },
  { href: "/curiosidades", label: "Curiosidades" },
  { href: "/parceiros", label: "Seja parceiro" },
  { href: "/contato", label: "Contato" },
]

export function Footer() {
  return (
    <footer data-testid="footer" className="bg-royal text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-14 place-items-center rounded-xl bg-white">
              <IceCreamBowl className="size-8 text-dourado" />
            </span>
            <div>
              <p className="font-serif text-xl font-bold">Gelatto Mannia</p>
              <p className="text-sm text-white/70">Sorvetes Artesanais</p>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
            Sorvete artesanal feito em pequenas fornadas, com fruta de verdade e receita de família.
          </p>
        </div>

        <div>
          <p className="font-serif text-lg font-semibold">Navegue</p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {navegue.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-dourado">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-serif text-lg font-semibold">Onde nos achar</p>
          <p className="mt-4 text-sm text-white/70">
            {LOJA.endereco}
            <br />
            {LOJA.cidade}
            <br />
            {LOJA.horario}
            <br />
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="transition-colors hover:text-dourado">{LOJA.telefone}</a>
          </p>
          <div className="mt-5 flex gap-3">
            <a href={LOJA.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" data-testid="footer-instagram" className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500 transition-transform hover:-translate-y-1">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
            </a>
            <a href={LOJA.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" data-testid="footer-facebook" className="grid size-11 place-items-center rounded-full bg-blue-600 transition-transform hover:-translate-y-1">
              <svg viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6z" /></svg>
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="WhatsApp" data-testid="footer-whatsapp" className="grid size-11 place-items-center rounded-full bg-green-500 transition-transform hover:-translate-y-1">
              <MessageCircle className="size-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-white/60">
        © {new Date().getFullYear()} Sorvetes Gelatto Mannia. Todos os direitos reservados.
        <span className="mt-1 block text-white/50">
          Feito com <Heart className="inline size-3 text-coral-suave" /> para você
        </span>
      </div>
    </footer>
  )
}
