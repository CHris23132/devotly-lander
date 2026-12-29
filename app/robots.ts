import type { MetadataRoute } from "next"
import { siteUrl } from "@/lib/site"

export default function robots(): MetadataRoute.Robots {
  const base = siteUrl()

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/about", "/coupon-book/admin", "/my-book/", "/unsubscribe", "/api/"],
    },
    sitemap: `${base}/sitemap.xml`,
    host: base,
  }
}
