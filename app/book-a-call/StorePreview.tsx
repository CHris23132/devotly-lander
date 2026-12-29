"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import styles from "./Booking.module.css"

const brands = [
  { theme: "fashion", image: "fashion.webp", icon: "C", name: "Cherry Pop Vintage", lines: ["New season.", "Same regulars."] },
  { theme: "beauty", image: "beauty.webp", icon: "L", name: "Lumière Beauty", lines: ["Glow more.", "Come back often."] },
  { theme: "active", image: "activewear.jpg", icon: "N", name: "Northline Active", lines: ["Train hard.", "Shop easy."] },
]

const products = [
  { name: "Mobile App", detail: "Built & maintained for you" },
  { name: "Agent Workforce", detail: "Agents that bring shoppers back" },
  { name: "Rewards Program", detail: "Points, VIP tiers & referrals" },
]

export default function StorePreview({ badge }: { badge: string }) {
  const [active, setActive] = useState(0)
  const brand = brands[active]

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let timer: number | undefined
    function sync() {
      window.clearInterval(timer)
      if (!motion.matches) timer = window.setInterval(() => setActive((i) => (i + 1) % brands.length), 3600)
    }
    sync()
    motion.addEventListener("change", sync)
    return () => {
      window.clearInterval(timer)
      motion.removeEventListener("change", sync)
    }
  }, [])

  return (
    <section className={styles.visual} aria-label="Example brand apps built with Devotly">
      <div className={styles.top}>
        <Link className={styles.logo} href="/" aria-label="Devotly home">
          <Image src="/logo.png" alt="Devotly" width={148} height={49} priority />
        </Link>
        <span className={styles.call}>{badge}</span>
      </div>
      <div className={styles.stage}>
        <div className={styles.phone} aria-hidden="true">
          <div className={styles.screen} data-theme={brand.theme}>
            {brands.map((item, index) => (
              <div key={item.theme} className={`${styles.slide} ${active === index ? styles.active : ""}`}>
                <Image src={`/book-a-call/${item.image}`} alt="" fill sizes="(max-width: 880px) 220px, 265px"
                  priority={index === 0} />
              </div>
            ))}
            <div className={styles.shade} />
            <div className={styles.slash} />
            <div className={styles.island} />
            <div className={styles.splashcopy} key={active}>
              <div className={styles.appicon}>{brand.icon}</div>
              <small>{brand.name.toUpperCase()}</small>
              <p className={styles.brandHeadline}>{brand.lines[0]}<br />{brand.lines[1]}</p>
              <div className={styles.progress}>
                {brands.map(({ theme }, index) => <i key={theme} className={index === active ? styles.active : index < active ? styles.done : undefined} />)}
              </div>
            </div>
          </div>
        </div>
        <ul className={styles.callouts}>
          {products.map(({ name, detail }, index) => (
            <li className={`${styles.callout} ${styles[`callout-${index + 1}`]}`} key={name}>
              <small>0{index + 1}</small><b>{name}</b><span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
