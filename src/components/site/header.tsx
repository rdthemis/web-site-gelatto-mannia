"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, IceCreamBowl } from "lucide-react"

const links = [
  { href: "/", label: "Início" },
  { href: "/#historia", label: "Nossa história" },
  { href: "/produtos", label: "Produtos" },
  { href: "/galeria", label: "Galeria" },
  { href: "/curiosidades", label: "Curiosidades" },
  { href: "/parceiros", label: "Parceiros" },
  { href: "/contato", label: "Contato" },
]

export function Header() {
  const [aberto, setAberto] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold text-chocolate">
          <IceCreamBowl className="size-6 text-morango" />
          Gelatto Mannia
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-sm font-medium text-chocolate/75 transition hover:bg-secondary hover:text-morango"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/produtos"
            className="ml-2 rounded-full bg-morango px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-morango/90"
          >
            Ver sabores
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setAberto((v) => !v)}
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          className="rounded-full p-2 text-chocolate md:hidden"
        >
          {aberto ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {aberto && (
        <nav className="flex flex-col gap-1 border-t border-border bg-background px-5 py-4 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setAberto(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-chocolate hover:bg-secondary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}