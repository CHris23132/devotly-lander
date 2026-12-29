import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import ProductArtwork from "@/components/lander/redesign/ProductArtwork"
import { chapters } from "@/components/lander/redesign/journeyContent"
import { products } from "@/components/lander/redesign/productCatalog"
import buttons from "@/components/lander/redesign/Hero.module.css"
import styles from "@/components/lander/redesign/Marketing.module.css"

type Props = { params: Promise<{ product: string }> }

export function generateStaticParams() {
  return products.map(({ slug }) => ({ product: slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { product: slug } = await params
  const product = products.find((item) => item.slug === slug)
  if (!product) return {}
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
  }
}

export default async function ProductPage({ params }: Props) {
  const { product: slug } = await params
  const product = products.find((item) => item.slug === slug)
  const chapter = product && chapters.find(({ id }) => id === product.chapterId)
  if (!product || !chapter) notFound()

  return (
    <>
      <Link href="/products" className={styles.textLink}>← All products</Link>
      <div className={styles.productIntro}>
        <header className={styles.pageIntro}>
          <p className={styles.eyebrow}>{product.name}</p>
          <h1>{product.headline}</h1>
          <p>{product.introduction}</p>
          <Link href="/how-it-works#getting-started" className={buttons.primary}>See how it works <span aria-hidden="true">↗</span></Link>
        </header>
        <ProductArtwork product={product} />
      </div>
      <div className={styles.detailGrid}>
        {chapter.steps.map((step) => (
          <article className={styles.glassCard} key={step.title}>
            <h2>{step.title}</h2>
            <p>{step.body}</p>
            {"metric" in step && <p className={styles.metric}>{step.metric}</p>}
          </article>
        ))}
      </div>
      <nav aria-label="Related products" className={styles.relatedLinks}>
        {products.filter(({ slug }) => slug !== product.slug).map((item) => (
          <Link key={item.slug} href={`/products/${item.slug}`} className={styles.textLink}>{item.name} →</Link>
        ))}
      </nav>
    </>
  )
}
