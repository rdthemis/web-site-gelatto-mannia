import Link from "next/link"
import { MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-chocolate text-creme">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold">Gelatto Mannia</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-creme/70">
            Sorvete artesanal feito em pequenas fornadas, com fruta de verdade e receita de família.
          </p>
        </div>

        <div>
          <p className="font-display text-lg font-semibold">Navegue</p>
          <ul className="mt-4 space-y-2 text-sm text-creme/70">
            <li><Link href="/produtos" className="hover:text-pistache">Sabores</Link></li>
            <li><Link href="/galeria" className="hover:text-pistache">Galeria</Link></li>
            <li><Link href="/curiosidades" className="hover:text-pistache">Curiosidades</Link></li>
            <li><Link href="/parceiros" className="hover:text-pistache">Seja parceiro</Link></li>
            <li><Link href="/contato" className="hover:text-pistache">Contato</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-display text-lg font-semibold">Onde nos achar</p>
          <p className="mt-4 text-sm text-creme/70">
            Rua das Palmeiras, 248, Centro
            <br />
            Seg a Dom, 11h às 22h
          </p>
          <div className="mt-5 flex gap-3">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid size-11 place-items-center rounded-full bg-creme/10 transition hover:bg-morango">
              
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid size-11 place-items-center rounded-full bg-creme/10 transition hover:bg-morango">
              
            </a>
            <a href="https://wa.me/5500000000000" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid size-11 place-items-center rounded-full bg-creme/10 transition hover:bg-morango">
              <MessageCircle className="size-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-creme/10 py-5 text-center text-xs text-creme/50">
        © {new Date().getFullYear()} Sorvetes Gelatto Mannia. Todos os direitos reservados.
      </div>
    </footer>
  )
}