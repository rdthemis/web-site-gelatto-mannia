import { getCuriosidades } from "@/lib/queries"

export const metadata = { title: "Curiosidades" }

export default async function CuriosidadesPage() {
  const itens = await getCuriosidades()

  return (
    <div className="mx-auto max-w-4xl px-5 py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-morango">Curiosidades</p>
      <h1 className="mt-3 font-display text-5xl font-extrabold text-chocolate">Histórias de sorvete</h1>

      <div className="mt-10 space-y-5">
        {itens.map((item) => (
          <article key={item.id} className="rounded-3xl border border-border bg-card p-7">
            <h2 className="font-display text-2xl font-bold text-chocolate">{item.title}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{item.body}</p>
          </article>
        ))}
      </div>
    </div>
  )
}