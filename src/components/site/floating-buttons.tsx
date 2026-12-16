"use client"

import { useEffect, useState } from "react"
import { ArrowUp, MessageCircle } from "lucide-react"

const mensagem = encodeURIComponent("Olá! Vim pelo site e gostaria de mais informações sobre os sorvetes.")

export function FloatingButtons() {
  const [mostrarTopo, setMostrarTopo] = useState(false)

  useEffect(() => {
    const onScroll = () => setMostrarTopo(window.scrollY > 500)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <a
        href={`https://wa.me/5500000000000?text=${mensagem}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Fale conosco pelo WhatsApp"
        data-testid="whatsapp-float-button"
        className="group fixed bottom-6 left-6 z-40 grid size-14 place-items-center rounded-full bg-green-500 shadow-lg transition-colors hover:bg-green-600"
      >
        <MessageCircle className="size-7 text-white" />
        <span className="pointer-events-none absolute left-16 whitespace-nowrap rounded-lg bg-white px-3 py-2 text-sm font-semibold text-gray-800 opacity-0 shadow-md transition-opacity group-hover:opacity-100">
          Fale conosco!
        </span>
      </a>
      <button
        type="button"
        aria-label="Voltar ao topo"
        data-testid="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-6 right-6 z-40 grid size-12 place-items-center rounded-full bg-dourado shadow-lg transition-[opacity,transform,background-color] duration-300 hover:bg-dourado-claro ${
          mostrarTopo ? "scale-100 opacity-100" : "pointer-events-none scale-0 opacity-0"
        }`}
      >
        <ArrowUp className="size-5 text-royal" />
      </button>
    </>
  )
}
