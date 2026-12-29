import type { Metadata } from "next"
import SiteSchema from "@/components/seo/SiteSchema"
import { SITE_NAME, siteUrl } from "@/lib/site"
import "./globals.css"

const base = siteUrl()

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: {
    default: `${SITE_NAME} — AI Operator for Shopify retention`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Devotly finds revenue left on the table, runs personalized retention campaigns within your guardrails, and layers on loyalty plus a done-for-you native app.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: base,
    title: `${SITE_NAME} — AI Operator for Shopify retention`,
    description:
      "Win back customers, grow repeat purchases, and run loyalty plus a done-for-you Shopify mobile app.",
  },
  icons: {
    icon: [{ url: "/exec-041ce204-f4b5-4fd7-8227-6b8a0188fffc.png", type: "image/png" }],
    apple: [{ url: "/exec-041ce204-f4b5-4fd7-8227-6b8a0188fffc.png" }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('motion')}`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <SiteSchema />
      </head>
      <body>{children}</body>
    </html>
  )
}
