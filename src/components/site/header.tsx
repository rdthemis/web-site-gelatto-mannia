"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, X, IceCreamBowl } from "lucide-react"
import { cn } from "@/lib/utils"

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
  const pathname = usePathname()
  const [aberto, setAberto] = useState(false)
  const [rolou, setRolou] = useState(false)

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 50)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const transparente = pathname === "/" && !rolou && !aberto

  return (
    <header
      data-testid="main-navigation"
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300",
        transparente ? "bg-transparent" : "bg-white/95 shadow-lg backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          data-testid="logo-link"
          className={cn(
            "flex items-center gap-2 font-serif text-2xl font-bold transition-colors",
            transparente ? "text-white" : "text-royal"
          )}
        >
          <IceCreamBowl className="size-7 text-dourado" />
          Gelatto Mannia
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-testid={`nav-${link.href.replace(/[/#]/g, "") || "inicio"}`}
              className={cn(
                "nav-link text-[15px] font-semibold transition-colors hover:text-dourado",
                transparente ? "text-white" : "text-royal",
                pathname === link.href && "ativo"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/produtos"
            data-testid="nav-cta-sabores"
            className="rounded-full bg-dourado px-5 py-2.5 text-sm font-bold text-royal transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-dourado-claro"
          >
            Ver sabores
          </Link>
        </nav>

        <button
          type="button"
          data-testid="mobile-menu-button"
          onClick={() => setAberto((v) => !v)}
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          className={cn("rounded-full p-2 lg:hidden", transparente ? "text-white" : "text-royal")}
        >
          {aberto ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {aberto && (
        <nav className="mx-4 mb-3 flex flex-col gap-1 overflow-hidden rounded-2xl bg-white px-4 py-4 shadow-lg lg:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setAberto(false)}
              className="rounded-xl px-3 py-2.5 font-semibold text-royal transition-colors hover:text-dourado"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
