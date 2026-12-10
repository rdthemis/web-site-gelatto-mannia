import Link from "next/link"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { LogoutButton } from "@/components/admin/logout-button"

const menu = [
  { href: "/admin", label: "Visão geral" },
  { href: "/admin/produtos", label: "Produtos" },
  { href: "/admin/galeria", label: "Galeria" },
  { href: "/admin/curiosidades", label: "Curiosidades" },
  { href: "/admin/mensagens", label: "Mensagens" },
]

export const dynamic = "force-dynamic"

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session?.user) redirect("/admin/login")

  return (
    <div className="flex min-h-screen bg-muted/40">
      <aside className="hidden w-64 shrink-0 border-r bg-card p-6 md:block">
        <Link href="/" className="font-display text-lg font-bold text-chocolate">
          Gelatto Mannia
        </Link>
        <p className="mt-1 text-xs text-muted-foreground">{session.user.email}</p>

        <nav className="mt-8 space-y-1">
          {menu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-xl px-3 py-2 text-sm font-medium text-chocolate/80 transition hover:bg-secondary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-10">
          <LogoutButton />
        </div>
      </aside>

      <div className="flex-1 p-6 md:p-10">{children}</div>
    </div>
  )
}