import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const sans = Geist({ variable: "--sans", subsets: ["latin"] })
const mono = Geist_Mono({ variable: "--mono", subsets: ["latin"] })
const title = "Antônio Neto | Desenvolvedor Full Stack e Pesquisador"
const description = "Portfólio de Antônio Neto. Crio sistemas, automações e soluções de IA. Conheça meus projetos, pesquisas e reconhecimentos."

export const metadata: Metadata = {
  metadataBase: new URL("https://antonioneto.dev"),
  title, description,
  alternates: { canonical: "/" },
  openGraph: {
    title, description, locale: "pt_BR", type: "website", url: "/",
    images: [{ url: "/neto.png", width: 901, height: 903, alt: "Antônio Neto" }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body className={sans.variable + " " + mono.variable}>{children}</body>
    </html>
  )
}
