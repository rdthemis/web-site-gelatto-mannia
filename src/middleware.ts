import NextAuth from "next-auth"
import { NextResponse } from "next/server"
import { authConfig } from "@/lib/auth.config"

const { auth } = NextAuth(authConfig)

export default auth((req) => {
  const { pathname } = req.nextUrl
  const naTelaDeLogin = pathname === "/admin/login"

  if (!req.auth && !naTelaDeLogin) {
    const url = new URL("/admin/login", req.nextUrl.origin)
    url.searchParams.set("callbackUrl", pathname)
    return NextResponse.redirect(url)
  }

  if (req.auth && naTelaDeLogin) {
    return NextResponse.redirect(new URL("/admin", req.nextUrl.origin))
  }
})

export const config = {
  matcher: ["/admin/:path*"],
}