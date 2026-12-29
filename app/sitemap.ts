import type { MetadataRoute } from "next"
import { products } from "@/components/lander/redesign/productCatalog"

function siteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "")
  if (fromEnv && !fromEnv.includes("localhost")) return fromEnv
  return "https://www.devotly.app"
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl()
  const lastModified = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/products`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/how-it-works`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/pricing`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/support`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/book-a-call`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/coupon-book`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/b/demo`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ]

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${base}/products/${product.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }))

  return [...staticRoutes, ...productRoutes]
}
