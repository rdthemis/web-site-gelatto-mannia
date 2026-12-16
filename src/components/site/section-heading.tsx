import { cn } from "@/lib/utils"

type Props = {
  eyebrow: string
  title: string
  description?: string
  align?: "center" | "left"
  as?: "h1" | "h2"
  testId?: string
}

export function SectionHeading({ eyebrow, title, description, align = "center", as: Tag = "h2", testId }: Props) {
  const centro = align === "center"
  return (
    <div className={cn("mb-12", centro && "text-center")}>
      <span className="text-sm font-semibold uppercase tracking-wider text-dourado">{eyebrow}</span>
      <div>
        <Tag
          data-testid={testId}
          className={cn(
            "section-title mt-2 text-3xl font-bold text-royal sm:text-4xl lg:text-5xl",
            !centro && "esquerda"
          )}
        >
          {title}
        </Tag>
      </div>
      {description && (
        <p className={cn("mt-6 max-w-2xl text-base text-grafite lg:text-lg", centro && "mx-auto")}>{description}</p>
      )}
    </div>
  )
}
