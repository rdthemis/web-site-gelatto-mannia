import type { Metadata } from "next"
import { Baloo_2, Fraunces, Inter, Nunito } from "next/font/google"
import { Toaster } from "sonner"
import "./globals.css"

const baloo = Baloo_2({ subsets: ["latin"], variable: "--font-baloo", weight: ["500", "600", "700", "800"] })
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" })
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito-sans" })

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: {
    default: "Sorvetes Gelatto Mannia | Sorvete artesanal feito com afeto",
    template: "%s | Gelatto Mannia",
  },
  description:
    "Sorvete artesanal em potes, picolés, açaí e milkshakes. Ingredientes selecionados e produção própria, feita todos os dias.",
  openGraph: {
    title: "Sorvetes Gelatto Mannia",
    description: "Sorvete artesanal feito com carinho, do primeiro ao último sabor.",
    locale: "pt_BR",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${baloo.variable} ${inter.variable} ${fraunces.variable} ${nunito.variable}`}>
      <body className="antialiased">
        {children}
        <Toaster richColors position="top-center" />
      </body>
    </html>
  )
}