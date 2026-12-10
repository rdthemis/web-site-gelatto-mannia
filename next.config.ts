import type { NextConfig } from "next"

const ehDev = process.env.NODE_ENV === "development"
const mediaUrl = process.env.NEXT_PUBLIC_MEDIA_URL

if (!ehDev && !mediaUrl) {
  throw new Error(
    "NEXT_PUBLIC_MEDIA_URL não definida. Configure no painel da Vercel antes do build."
  )
}

function origemDaMidia() {
  const url = new URL(mediaUrl ?? "https://midia.sorvetesgelattomannia.com.br")
  return {
    protocol: url.protocol.replace(":", "") as "http" | "https",
    hostname: url.hostname,
    ...(url.port ? { port: url.port } : {}),
  }
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,

  images: {
  dangerouslyAllowLocalIP: ehDev,
  unoptimized: !ehDev,
  remotePatterns: ehDev
    ? [
        { protocol: "http", hostname: "localhost", port: "9000", pathname: "/gelatto-midia/**" },
        { protocol: "http", hostname: "192.168.3.52", port: "9000", pathname: "/gelatto-midia/**" },
      ]
    : [],
},

  experimental: {
    optimizePackageImports: ["lucide-react"],
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ]
  },
}

export default nextConfig