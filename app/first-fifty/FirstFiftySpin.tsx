"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import styles from "./FirstFifty.module.css"

const PRIZES = [
  { months: 3, weight: 55 },
  { months: 4, weight: 25 },
  { months: 5, weight: 15 },
  { months: 6, weight: 5 },
] as const

const SLICES = [3, 4, 3, 5, 3, 4, 3, 6] as const
const STORAGE_KEY = "devotly-first-fifty-spin"
const SLICE_DEG = 360 / SLICES.length

function pickMonths() {
  const total = PRIZES.reduce((sum, prize) => sum + prize.weight, 0)
  let ticket = Math.random() * total
  for (const prize of PRIZES) {
    ticket -= prize.weight
    if (ticket <= 0) return prize.months
  }
  return PRIZES[0].months
}

function sliceIndexFor(months: number) {
  const matches = SLICES.map((value, index) => (value === months ? index : -1)).filter((index) => index >= 0)
  return matches[Math.floor(Math.random() * matches.length)] ?? 0
}

export default function FirstFiftySpin() {
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [result, setResult] = useState<number | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const months = Number(saved)
      if ([3, 4, 5, 6].includes(months)) setResult(months)
    }
    setReady(true)
  }, [])

  const gradient = useMemo(() => {
    const colors = ["#1757e8", "#2f74ff", "#0f3fb8", "#5b8fff"]
    return SLICES.map((months, index) => {
      const start = index * SLICE_DEG
      const end = start + SLICE_DEG
      const color = months === 6 ? "#061633" : colors[index % colors.length]
      return `${color} ${start}deg ${end}deg`
    }).join(", ")
  }, [])

  function spin() {
    if (spinning || result != null) return
    const months = pickMonths()
    const index = sliceIndexFor(months)
    const target = 360 - (index * SLICE_DEG + SLICE_DEG / 2)
    const next = rotation + 360 * 6 + ((target - (rotation % 360) + 360) % 360)
    setSpinning(true)
    setRotation(next)
    window.setTimeout(() => {
      setResult(months)
      setSpinning(false)
      window.localStorage.setItem(STORAGE_KEY, String(months))
    }, 4200)
  }

  return (
    <div className={styles.canvas}>
      <main className={styles.page}>
        <div className={styles.grid}>
          <section className={styles.visual} aria-label="First fifty mobile app offer">
            <div className={styles.top}>
              <Link className={styles.logo} href="/" aria-label="Devotly home">
                <Image src="/logo.png" alt="Devotly" width={148} height={49} priority />
              </Link>
              <span className={styles.badge}>FIRST FIFTY · SHOPIFY</span>
            </div>
            <div className={styles.stage}>
              <div className={styles.wheelWrap}>
                <div className={styles.pointer} aria-hidden="true" />
                <div
                  className={styles.wheel}
                  style={{
                    background: `conic-gradient(from -90deg, ${gradient})`,
                    transform: `rotate(${rotation}deg)`,
                  }}
                  aria-hidden="true"
                >
                  {SLICES.map((months, index) => {
                    const angle = index * SLICE_DEG + SLICE_DEG / 2
                    return (
                      <span
                        key={`${months}-${index}`}
                        className={styles.sliceLabel}
                        style={{ transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(calc(var(--label-radius) * -1)) rotate(${-angle}deg)` }}
                      >
                        <b>{months}</b>
                        <small>mo</small>
                      </span>
                    )
                  })}
                </div>
                <div className={styles.hub}>SPIN</div>
              </div>
            </div>
          </section>

          <section className={styles.formside} aria-labelledby="first-fifty-title">
            <div className={styles.mobileTop}>
              <Link className={styles.logo} href="/" aria-label="Devotly home">
                <Image src="/logo.png" alt="Devotly" width={148} height={49} priority />
              </Link>
              <span className={styles.badge}>FIRST FIFTY</span>
            </div>
            <p className={styles.eyebrow}>LIMITED SHOPIFY OFFER</p>
            <h1 id="first-fifty-title">
              Get a mobile app built for your Shopify store, <em>free for 3–6 months.</em>
            </h1>
            <p className={styles.lede}>
              The first fifty brands can spin once. Most wins land on 3 months. 6 months is rare, but possible.
            </p>

            {ready && result != null ? (
              <div className={styles.result} role="status">
                <p className={styles.resultKicker}>You unlocked</p>
                <p className={styles.resultValue}>{result} months free</p>
                <p>We’ll build and maintain your Shopify mobile app for {result} months at no cost.</p>
                <Link className={styles.cta} href="/book-a-call?interest=Mobile%20App">
                  Book a call to claim it <span aria-hidden="true">↗</span>
                </Link>
              </div>
            ) : (
              <button className={styles.cta} type="button" onClick={spin} disabled={!ready || spinning}>
                {spinning ? "Spinning…" : "Spin the wheel"}
              </button>
            )}

            <ul className={styles.odds}>
              {PRIZES.map((prize) => (
                <li key={prize.months}>
                  <b>{prize.months} months</b>
                  <span>{prize.weight}%</span>
                </li>
              ))}
            </ul>
            <p className={styles.micro}>
              One spin per visitor. Offer for the first fifty Shopify brands.{" "}
              <Link href="/privacy">Privacy policy</Link>.
            </p>
          </section>
        </div>
      </main>
    </div>
  )
}
