"use client"

import { signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"

export function LogoutButton() {
  return (
    <Button variant="outline" className="w-full" data-testid="admin-logout-button" onClick={() => signOut({ callbackUrl: "/admin/login" })}>
      Sair
    </Button>
  )
}