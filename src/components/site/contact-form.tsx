"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

type Props = { tipo?: "CONTATO" | "PARCERIA"; assuntoPadrao?: string }

const campo = "contact-input h-11 rounded-xl border-dourado/30 bg-white/80"
const rotulo = "font-semibold text-royal"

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
    }).catch(() => null)
    setEnviando(false)

    if (!resposta) {
      toast.error("Sem conexão. Tente novamente.")
      return
    }
    if (!resposta.ok) {
      const erro = await resposta.json().catch(() => ({}))
      toast.error(erro.error ?? "Não foi possível enviar. Tente novamente.")
      return
    }

    toast.success("Mensagem enviada. Respondemos em até um dia útil.")
    form.reset()
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" data-testid="contact-form">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name" className={rotulo}>Nome</Label>
          <Input id="name" name="name" required minLength={2} placeholder="Seu nome" className={campo} data-testid="input-name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className={rotulo}>E-mail</Label>
          <Input id="email" name="email" type="email" required placeholder="voce@email.com" className={campo} data-testid="input-email" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone" className={rotulo}>WhatsApp</Label>
          <Input id="phone" name="phone" placeholder="(00) 00000-0000" className={campo} data-testid="input-phone" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="subject" className={rotulo}>Assunto</Label>
          <Input id="subject" name="subject" required defaultValue={assuntoPadrao} placeholder="Como podemos ajudar?" className={campo} data-testid="input-subject" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className={rotulo}>Mensagem</Label>
        <Textarea id="message" name="message" required minLength={10} rows={5} placeholder="Escreva sua mensagem" className="contact-input min-h-[120px] rounded-xl border-dourado/30 bg-white/80" data-testid="input-message" />
      </div>

      <Button
        type="submit"
        disabled={enviando}
        data-testid="submit-button"
        className="h-auto w-full rounded-xl bg-dourado py-4 text-lg font-bold text-royal hover:bg-dourado-claro"
      >
        {enviando ? "Enviando..." : tipo === "PARCERIA" ? "Quero ser parceiro" : "Enviar mensagem"}
      </Button>
    </form>
  )
}
