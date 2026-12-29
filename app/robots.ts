import type { MetadataRoute } from "next"

function siteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "")
  if (fromEnv && !fromEnv.includes("localhost")) return fromEnv
  return "https://www.devotly.app"
}

export default function robots(): MetadataRoute.Robots {
  const base = siteUrl()

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/about",
        "/coupon-book/admin",
        "/my-book/",
        "/unsubscribe",
        "/api/",
      ],
    },
    sitemap: `${base}/sitemap.xml`,
    host: base,
  }
}
