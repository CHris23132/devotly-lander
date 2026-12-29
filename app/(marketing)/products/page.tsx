import type { Metadata } from "next"
import Link from "next/link"
import ProductArtwork from "@/components/lander/redesign/ProductArtwork"
import { products } from "@/components/lander/redesign/productCatalog"
import styles from "@/components/lander/redesign/Marketing.module.css"

export const metadata: Metadata = {
  title: "Products",
  description: "Explore Devotly’s Shopify mobile app, AI agents, and rewards programs.",
  alternates: { canonical: "/products" },
}

export default function ProductsPage() {
  return (
    <>
      <header className={styles.pageIntro}>
        <p className={styles.eyebrow}>Products</p>
        <h1>Three ways to grow <em>customer value</em></h1>
        <p>Give shoppers an app, use order history to run smarter campaigns, and make every purchase count with rewards.</p>
      </header>
      <ul className={styles.productGrid}>
        {products.map((product) => (
          <li key={product.slug}>
            <Link href={`/products/${product.slug}`} className={`${styles.productLink} ${styles.glassCard}`}>
              <ProductArtwork product={product} />
              <div className={styles.productLinkCopy}>
                <h2>{product.name} <span aria-hidden="true">↗</span></h2>
                <p>{product.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
