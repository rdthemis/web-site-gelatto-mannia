import { ChevronDown } from "lucide-react"

export function CuriosityItem({ id, title, body, open }: { id: string; title: string; body: string; open?: boolean }) {
  return (
    <details
      open={open}
      data-testid={`curiosity-${id}`}
      className="curiosity-card group rounded-xl bg-creme-base shadow-md"
    >
      <summary className="flex items-center justify-between gap-4 px-6 py-5">
        <span className="font-serif text-lg font-bold text-royal transition-colors group-hover:text-dourado">
          {title}
        </span>
        <ChevronDown className="chevron size-5 shrink-0 text-royal transition-transform duration-300" />
      </summary>
      <p className="px-6 pb-5 leading-relaxed text-grafite">{body}</p>
    </details>
  )
}
