import JourneyVisual from "./JourneyVisuals"
import { chapters } from "./journeyContent"
import type { Product } from "./productCatalog"
import styles from "./Marketing.module.css"

export default function ProductArtwork({ product }: { product: Product }) {
  const chapter = chapters.find(({ id }) => id === product.chapterId)

  if (!chapter) return null

  return (
    <div className={styles.productArtwork} data-product={product.slug} aria-hidden="true">
      <JourneyVisual chapter={chapter} index={0} wide={product.chapterId === "goals"} />
    </div>
  )
}
