"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import Logo from "../Logo"
import ProductArtwork from "./ProductArtwork"
import { products, siteLinks } from "./productCatalog"
import styles from "./Hero.module.css"
import menuStyles from "./Marketing.module.css"

export default function RedesignNav() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const mobileButton = useRef<HTMLButtonElement>(null)
  const productsButton = useRef<HTMLButtonElement>(null)

  function closeMenus() {
    setMobileOpen(false)
    setProductsOpen(false)
  }

  useEffect(() => {
    if (!productsOpen && !mobileOpen) return
    function onOutsidePointer(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) closeMenus()
    }
    document.addEventListener("pointerdown", onOutsidePointer)
    return () => document.removeEventListener("pointerdown", onOutsidePointer)
  }, [productsOpen, mobileOpen])

  return (
    <header className={styles.header} ref={header}
      onBlur={(event) => {
        if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) closeMenus()
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return
        if (productsOpen) {
          setProductsOpen(false)
          productsButton.current?.focus()
        } else if (mobileOpen) {
          setMobileOpen(false)
          mobileButton.current?.focus()
        }
      }}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className={styles.navBar}>
        <Logo />
        <button className={styles.menuButton} ref={mobileButton} type="button"
          aria-expanded={mobileOpen} aria-controls="redesign-navigation" onClick={() => {
            setMobileOpen(!mobileOpen)
            if (mobileOpen) setProductsOpen(false)
          }}>
          {mobileOpen ? "Close" : "Menu"}
        </button>

        <nav id="redesign-navigation" className={`${styles.navigation} ${menuStyles.siteNavigation}`}
          data-open={mobileOpen} aria-label="Primary">
          <div className={menuStyles.productsMenu}>
            <button ref={productsButton} type="button" className={menuStyles.productsToggle}
              data-current={pathname.startsWith("/products")} aria-expanded={productsOpen}
              aria-controls="product-navigation" onClick={() => setProductsOpen(!productsOpen)}>
              Products <span aria-hidden="true" />
            </button>
            {productsOpen && (
              <div id="product-navigation" className={menuStyles.dropdown}>
                <ul className={menuStyles.menuCards}>
                  {products.map((product) => {
                    const href = `/products/${product.slug}`
                    return (
                      <li key={product.slug}>
                        <Link href={href} aria-current={pathname === href ? "page" : undefined}
                          className={menuStyles.productLink} onClick={closeMenus}>
                          <ProductArtwork product={product} />
                          <div className={menuStyles.productLinkCopy}>
                            <strong>{product.name} <span aria-hidden="true">↗</span></strong>
                            <p>{product.description}</p>
                          </div>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
                <Link href="/products" className={menuStyles.overviewLink} onClick={closeMenus}
                  aria-current={pathname === "/products" ? "page" : undefined}>
                  View all products <span aria-hidden="true">→</span>
                </Link>
              </div>
            )}
          </div>
          {siteLinks.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
              onClick={closeMenus}>{label}</Link>
          ))}
          <Link href="/how-it-works#getting-started" className={styles.primary} onClick={closeMenus}>
            Get started <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
