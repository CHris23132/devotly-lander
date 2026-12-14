"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { benchmarks, chapters, finalCall } from "./journeyContent"
import { registerJourneyScene } from "./journeyScroll"
import heroStyles from "./Hero.module.css"
import styles from "./Journey.module.css"

function BenchmarkBand() {
  const band = useRef(null)
  const animationFrame = useRef(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const numerals = [...band.current.querySelectorAll("[data-value]")]
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const phase = Math.min(1, (now - start) / 1200)
        for (const numeral of numerals) numeral.textContent = Math.round(Number(numeral.dataset.value) * (1 - (1 - phase) ** 3))
        if (phase < 1) animationFrame.current = requestAnimationFrame(tick)
      }
      animationFrame.current = requestAnimationFrame(tick)
    }, { threshold: .35 })
    observer.observe(band.current)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(animationFrame.current)
    }
  }, [])

  return (
    <aside className={styles.benchmarks} aria-label="Mobile commerce benchmarks" ref={band}>
      <div className={styles.journeyShell}>
        <ul>
          {benchmarks.claims.map((claim) => {
            const matches = [...claim.matchAll(/(~)(\d+)(×|%)/g)]
            return (
              <li key={claim} aria-label={claim}>
                {matches[0].index > 0 && <span className={styles.benchmarkPrefix} aria-hidden="true">{claim.slice(0, matches[0].index).trim()}</span>}
                <div className={styles.benchmarkValue} aria-hidden="true">
                  {matches.map((match, index) => (
                    <span key={match[0]}>{index ? " / " : ""}{match[1]}<span data-value={match[2]}>{match[2]}</span>{match[3]}</span>
                  ))}
                </div>
                <span aria-hidden="true">
                  {matches.length === 1 ? claim.slice(matches[0][0].length).trim()
                    : [claim.slice(matches[0].index + matches[0][0].length, matches[1].index).trim(), claim.slice(matches[1].index + matches[1][0].length).trim()].join(" ")}
                </span>
              </li>
            )
          })}
        </ul>
        <p>{benchmarks.note}</p>
      </div>
    </aside>
  )
}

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
    <>
      <BenchmarkBand />
      <section className={styles.finalCall} aria-labelledby="journey-final-title" ref={banner}>
        <div className={styles.finalDecor} aria-hidden="true">
          <Image src="/demo-iphone/portraits/36439572.jpg" alt="" width={88} height={88} />
          <span>{chapters[0].steps[2].visual.notifications[1].title}</span>
          <Image src="/demo-iphone/portraits/1239291.jpg" alt="" width={76} height={76} />
          <span>{chapters[2].steps[2].visual.give} · {chapters[2].steps[2].visual.get}</span>
        </div>
        <h2 id="journey-final-title">{finalCall.title} <em>{finalCall.accent}</em></h2>
        <div className={styles.finalActions}>
          <a className={heroStyles.primary} href="#get-started">{finalCall.primary} <span aria-hidden="true">↗</span></a>
          <a className={heroStyles.secondary} href="#how-it-works">{finalCall.secondary}</a>
        </div>
      </section>
    </>
  )
}
