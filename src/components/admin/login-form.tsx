"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { signIn } from "next-auth/react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [carregando, setCarregando] = useState(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const dados = new FormData(event.currentTarget)
    setCarregando(true)

    const resultado = await signIn("credentials", {
      email: String(dados.get("email")),
      password: String(dados.get("password")),
      redirect: false,
    })

    setCarregando(false)

    if (resultado?.error) {
      toast.error("E-mail ou senha inválidos")
      return
    }

    router.push(searchParams.get("callbackUrl") ?? "/admin")
    router.refresh()
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">E-mail</Label>
        <Input id="email" name="email" type="email" required autoComplete="email" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Senha</Label>
        <Input id="password" name="password" type="password" required autoComplete="current-password" />
      </div>
      <Button type="submit" disabled={carregando} className="w-full rounded-full">
        {carregando ? "Entrando..." : "Entrar"}
      </Button>
    </form>
  )
}