import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { FloatingButtons } from "@/components/site/floating-buttons"

export const dynamic = "force-dynamic"

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-theme flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 pt-20">{children}</main>
      <Footer />
      <FloatingButtons />
    </div>
  )
}
