"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

type Props = { tipo?: "CONTATO" | "PARCERIA"; assuntoPadrao?: string }

export function ContactForm({ tipo = "CONTATO", assuntoPadrao = "" }: Props) {
  const [enviando, setEnviando] = useState(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const dados = Object.fromEntries(new FormData(form))

    setEnviando(true)
    const resposta = await fetch("/api/contato", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...dados, type: tipo }),
    })
    setEnviando(false)

    if (!resposta.ok) {
      const erro = await resposta.json().catch(() => ({}))
      toast.error(erro.error ?? "Não foi possível enviar. Tente novamente.")
      return
    }

    toast.success("Mensagem enviada. Respondemos em até um dia útil.")
    form.reset()
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Nome</Label>
          <Input id="name" name="name" required minLength={2} placeholder="Seu nome" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">E-mail</Label>
          <Input id="email" name="email" type="email" required placeholder="voce@email.com" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone">WhatsApp</Label>
          <Input id="phone" name="phone" placeholder="(00) 00000-0000" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="subject">Assunto</Label>
          <Input id="subject" name="subject" required defaultValue={assuntoPadrao} placeholder="Como podemos ajudar?" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Mensagem</Label>
        <Textarea id="message" name="message" required minLength={10} rows={5} placeholder="Escreva sua mensagem" />
      </div>

      <Button type="submit" disabled={enviando} className="w-full rounded-full bg-morango py-6 text-base font-semibold hover:bg-morango/90">
        {enviando ? "Enviando..." : tipo === "PARCERIA" ? "Quero ser parceiro" : "Enviar mensagem"}
      </Button>
    </form>
  )
}