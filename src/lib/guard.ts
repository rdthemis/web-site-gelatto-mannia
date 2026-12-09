import { auth } from "./auth"

export async function requireUser() {
  const session = await auth()
  return session?.user ?? null
}

export async function requireAdmin() {
  const user = await requireUser()
  if (!user || user.role !== "ADMIN") return null
  return user
}