import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { mediaUrl } from "@/lib/media";

export function Hero({ imagemKey }: { imagemKey?: string }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-creme via-[#ffe6d5] to-[#ffc9c0]">
      <div className="pointer-events-none absolute -left-24 top-10 size-72 rounded-full bg-pistache/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 size-80 rounded-full bg-morango/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-morango">
            Artesanal de verdade
          </span>
          <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.05] text-chocolate md:text-6xl">
            Gelatto Mannia
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-chocolate/75">
            Sorvete feito em pequenas fornadas, com fruta de verdade e a calma
            de quem faz com afeto. Do primeiro ao último sabor.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/produtos"
              className="rounded-full bg-morango px-7 py-3.5 font-semibold text-white shadow-lg shadow-morango/25 transition hover:-translate-y-0.5 hover:bg-morango/90"
            >
              Ver sabores
            </Link>
            <Link
              href="/parceiros"
              className="rounded-full border-2 border-chocolate/15 bg-white/60 px-7 py-3.5 font-semibold text-chocolate transition hover:border-chocolate/30 hover:bg-white"
            >
              Seja nosso parceiro
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-white/50 shadow-2xl shadow-chocolate/20 ring-8 ring-white/40">
            {imagemKey ? (
              <Image
                src={mediaUrl(imagemKey, "hero")}
                alt="Sorvete artesanal da Gelatto Mannia"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 45vw"
                className="object-cover"
              />
            ) : (
              <div className="grid h-full place-items-center bg-gradient-to-br from-creme to-coral/30 text-center text-sm font-medium text-chocolate/50">
                Coloque aqui a foto ou o vídeo de destaque
              </div>
            )}
          </div>
          <div className="animate-flutuar absolute -left-6 top-10 hidden rounded-2xl bg-white px-4 py-3 shadow-xl md:block">
            <p className="text-xs text-muted-foreground">Feito hoje</p>
            <p className="font-display text-lg font-bold text-chocolate">
              24 sabores
            </p>
          </div>
        </div>
      </div>

      <div className="relative flex justify-center pb-8">
        <ChevronDown className="size-6 animate-bounce text-chocolate/40" />
      </div>
    </section>
  );
}
