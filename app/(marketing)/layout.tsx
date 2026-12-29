import Link from "next/link"
import Logo from "@/components/lander/Logo"
import RedesignNav from "@/components/lander/redesign/RedesignNav"
import { siteLinks } from "@/components/lander/redesign/productCatalog"
import styles from "@/components/lander/redesign/Marketing.module.css"

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.site}>
      <RedesignNav />
      <main id="main" className={styles.page}>{children}</main>
      <footer className={styles.footer}>
        <Logo />
        <nav aria-label="Footer">
          <Link href="/products">Products</Link>
          {siteLinks.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
          <Link href="/book-a-call">Book a Call</Link>
          <Link href="/coupon-book">Coupon Book</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
      </footer>
    </div>
  )
}
