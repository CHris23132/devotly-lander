"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { chapters, finalCall } from "./journeyContent"
import { registerJourneyScene } from "./journeyScroll"
import heroStyles from "./Hero.module.css"
import styles from "./Journey.module.css"

export default function JourneyEnd() {
  const banner = useRef(null)

  useEffect(() => {
    const section = banner.current
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    return registerJourneyScene(section, () => {
      if (preference.matches) return
      const shift = Math.max(-45, Math.min(45, (window.innerHeight / 2 - section.getBoundingClientRect().top) * .12))
      return () => section.style.setProperty("--final-drift", `${shift}px`)
    })
  }, [])

  return (
    <section className={styles.finalCall} aria-labelledby="journey-final-title" ref={banner}>
      <div className={styles.finalDecor} aria-hidden="true">
        <Image src="/demo-iphone/portraits/36439572.jpg" alt="" width={88} height={88} />
        <span>{chapters[0].steps[2].visual.notifications[1].title}</span>
        <Image src="/demo-iphone/portraits/1239291.jpg" alt="" width={76} height={76} />
        <span>{chapters[2].steps[2].visual.give} · {chapters[2].steps[2].visual.get}</span>
      </div>
      <h2 id="journey-final-title">{finalCall.title} <em>{finalCall.accent}</em></h2>
      <div className={styles.finalActions}>
        <a className={heroStyles.primary} href="/book-a-call">{finalCall.primary} <span aria-hidden="true">↗</span></a>
        <a className={heroStyles.secondary} href="/book-a-call?type=design">{finalCall.secondary}</a>
      </div>
    </section>
  )
}
