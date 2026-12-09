import { Suspense } from "react"
import { LoginForm } from "@/components/admin/login-form"

export const metadata = { title: "Login" }

export default function LoginPage() {
  return (
    <div className="grid min-h-screen place-items-center bg-secondary/40 px-5">
      <div className="w-full max-w-sm rounded-3xl border bg-card p-8 shadow-xl">
        <h1 className="font-display text-2xl font-bold text-chocolate">Painel Gelatto Mannia</h1>
        <p className="mt-1 text-sm text-muted-foreground">Entre com sua conta de administrador.</p>
        <div className="mt-7">
          <Suspense fallback={null}>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </div>
  )
}