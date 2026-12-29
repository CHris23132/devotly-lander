import JsonLd from "@/components/seo/JsonLd"
import { SITE_NAME, SITELINK_PAGES, siteUrl } from "@/lib/site"

export default function SiteSchema() {
  const base = siteUrl()

  const organization = {
    "@type": "Organization",
    "@id": `${base}/#organization`,
    name: SITE_NAME,
    url: base,
    logo: `${base}/logo.png`,
  }

  const website = {
    "@type": "WebSite",
    "@id": `${base}/#website`,
    name: SITE_NAME,
    url: base,
    publisher: { "@id": `${base}/#organization` },
  }

  const navigation = {
    "@type": "ItemList",
    "@id": `${base}/#sitelinks`,
    name: `${SITE_NAME} pages`,
    itemListElement: SITELINK_PAGES.map((page, index) => ({
      "@type": "SiteNavigationElement",
      position: index + 1,
      name: page.name,
      description: page.description,
      url: `${base}${page.path}`,
    })),
  }

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [organization, website, navigation],
      }}
    />
  )
}
