"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { ChevronDown, IceCream } from "lucide-react"
import { mediaUrl } from "@/lib/media"
import { cn } from "@/lib/utils"

type Slide = { key: string; alt: string }

export function Hero({ slides }: { slides: Slide[] }) {
  const [atual, setAtual] = useState(0)

  useEffect(() => {
    if (slides.length < 2) return
    const id = setInterval(() => setAtual((i) => (i + 1) % slides.length), 5000)
    return () => clearInterval(id)
  }, [slides.length, atual])

  return (
    <section data-testid="hero-section" className="relative -mt-20 h-screen min-h-[600px] overflow-hidden bg-royal">
      {slides.length === 0 && (
        <div className="absolute inset-0 bg-gradient-to-br from-royal via-[#3d40a8] to-dourado/70" />
      )}
      {slides.map((slide, index) => (
        <div
          key={slide.key}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000",
            atual === index ? "opacity-100" : "opacity-0"
          )}
        >
          <Image
            src={mediaUrl(slide.key, "hero")}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className={cn("object-cover", atual === index && "ken-burns")}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/60" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div key={atual} className="hero-texto px-4 text-center text-white">
          <span className="inline-flex rounded-full bg-royal/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-dourado backdrop-blur-sm">
            Artesanal de verdade
          </span>
          <h1
            className="mt-5 text-5xl font-bold sm:text-6xl lg:text-7xl"
            style={{ textShadow: "2px 2px 10px rgba(0,0,0,0.3)" }}
          >
            Gelatto Mannia
          </h1>
          <p
            className="mx-auto mt-4 max-w-2xl text-lg font-light sm:text-xl lg:text-2xl"
            style={{ textShadow: "1px 1px 5px rgba(0,0,0,0.3)" }}
          >
            Sorvete feito em pequenas fornadas, com fruta de verdade e a calma de quem faz com afeto.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/produtos"
              data-testid="hero-cta-button"
              className="btn-pulse inline-flex items-center rounded-full bg-dourado px-8 py-4 text-lg font-bold text-royal transition-colors hover:bg-dourado-claro"
            >
              <IceCream className="mr-2 size-5" />
              Ver sabores
            </Link>
            <Link
              href="/parceiros"
              data-testid="hero-parceiro-button"
              className="inline-flex items-center rounded-full border-2 border-white/70 px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-white hover:text-royal"
            >
              Seja nosso parceiro
            </Link>
          </div>
        </div>
      </div>

      {slides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-3">
          {slides.map((slide, index) => (
            <button
              key={slide.key}
              type="button"
              aria-label={`Ir para imagem ${index + 1}`}
              data-testid={`carousel-dot-${index}`}
              onClick={() => setAtual(index)}
              className={cn("carousel-dot", atual === index && "ativo")}
            />
          ))}
        </div>
      )}

      <a
        href="#historia"
        className="absolute bottom-20 left-1/2 flex -translate-x-1/2 flex-col items-center text-white"
        data-testid="hero-scroll-indicator"
      >
        <span className="mb-2 text-sm">Role para explorar</span>
        <ChevronDown className="size-6 animate-bounce" />
      </a>
    </section>
  )
}
