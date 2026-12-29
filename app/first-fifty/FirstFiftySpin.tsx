"use client"

import Image from "next/image"
import Link from "next/link"
import { FormEvent, useEffect, useMemo, useRef, useState } from "react"
import StorePreview from "../book-a-call/StorePreview"
import booking from "../book-a-call/Booking.module.css"
import styles from "./FirstFifty.module.css"

const PRIZES = [
  { months: 3, weight: 55 },
  { months: 4, weight: 25 },
  { months: 5, weight: 15 },
  { months: 6, weight: 5 },
] as const

const SLICES = [3, 4, 3, 5, 3, 4, 3, 6] as const
const SPIN_KEY = "devotly-first-fifty-spin"
const CLAIM_KEY = "devotly-first-fifty-claim"
const SLICE_DEG = 360 / SLICES.length
const TOTAL_SPOTS = 50

type ClaimState = {
  spot: number
  claimed: number
  months: number
}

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

function landingRotation(index: number) {
  return 360 - (index * SLICE_DEG + SLICE_DEG / 2)
}

function readWheelAngle(el: HTMLElement | null) {
  if (!el) return 0
  const transform = getComputedStyle(el).transform
  if (!transform || transform === "none") return 0
  const matrix = new DOMMatrixReadOnly(transform)
  let deg = (Math.atan2(matrix.b, matrix.a) * 180) / Math.PI
  if (deg < 0) deg += 360
  return deg
}

export default function FirstFiftySpin() {
  const wheelRef = useRef<HTMLDivElement>(null)
  const spinButton = useRef<HTMLButtonElement>(null)
  const [rotation, setRotation] = useState(0)
  const [labelAngle, setLabelAngle] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [result, setResult] = useState<number | null>(null)
  const [ready, setReady] = useState(false)
  const [claimed, setClaimed] = useState(0)
  const [claim, setClaim] = useState<ClaimState | null>(null)
  const [wheelOpen, setWheelOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState("")
  const [form, setForm] = useState({ name: "", storeUrl: "", email: "", phone: "" })

  useEffect(() => {
    const saved = window.localStorage.getItem(SPIN_KEY)
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as { months?: number; index?: number }
        const months = parsed.months && [3, 4, 5, 6].includes(parsed.months) ? parsed.months : Number(saved)
        if ([3, 4, 5, 6].includes(months)) {
          const index = typeof parsed.index === "number" ? parsed.index : SLICES.findIndex((value) => value === months)
          const landed = landingRotation(index < 0 ? 0 : index)
          setResult(months)
          setRotation(landed)
          setLabelAngle(landed % 360)
        }
      } catch {
        const months = Number(saved)
        if ([3, 4, 5, 6].includes(months)) {
          const index = SLICES.findIndex((value) => value === months)
          const landed = landingRotation(index < 0 ? 0 : index)
          setResult(months)
          setRotation(landed)
          setLabelAngle(landed % 360)
        }
      }
    }

    const savedClaim = window.localStorage.getItem(CLAIM_KEY)
    if (savedClaim) {
      try {
        const parsed = JSON.parse(savedClaim) as ClaimState
        if (parsed?.spot && parsed?.months) setClaim(parsed)
      } catch {
        /* ignore bad local claim */
      }
    }

    fetch("/api/first-fifty")
      .then((res) => res.json())
      .then((data) => {
        if (typeof data?.claimed === "number") setClaimed(data.claimed)
      })
      .catch(() => undefined)

    setReady(true)
  }, [])

  useEffect(() => {
    if (!spinning) return
    let frame = 0
    const tick = () => {
      setLabelAngle(readWheelAngle(wheelRef.current))
      frame = window.requestAnimationFrame(tick)
    }
    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [spinning])

  useEffect(() => {
    if (!wheelOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    spinButton.current?.focus()
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape" && !spinning) setWheelOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [wheelOpen, spinning])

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
    if (spinning || result != null || claimed >= TOTAL_SPOTS) return
    const months = pickMonths()
    const index = sliceIndexFor(months)
    const target = landingRotation(index)
    const next = rotation + 360 * 6 + ((target - (rotation % 360) + 360) % 360)
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    setSpinning(true)
    setRotation(next)
    window.setTimeout(() => {
      setResult(months)
      setSpinning(false)
      setLabelAngle(next % 360)
      window.localStorage.setItem(SPIN_KEY, JSON.stringify({ months, index }))
    }, reduceMotion ? 0 : 4200)
  }

  async function submitClaim(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (result == null || submitting) return
    setSubmitting(true)
    setFormError("")
    try {
      const res = await fetch("/api/first-fifty", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, months: result }),
      })
      const data = await res.json()
      if (!res.ok) {
        setFormError(data?.error || "Could not claim this spot.")
        return
      }
      const nextClaim = { spot: data.spot, claimed: data.claimed, months: data.months ?? result }
      setClaim(nextClaim)
      setClaimed(data.claimed)
      window.localStorage.setItem(CLAIM_KEY, JSON.stringify(nextClaim))
    } catch {
      setFormError("Could not claim this spot. Try again.")
    } finally {
      setSubmitting(false)
    }
  }

  const soldOut = claimed >= TOTAL_SPOTS && !claim

  return (
    <div className={booking.canvas}>
      <main className={booking.page}>
        <div className={booking.grid}>
          <StorePreview badge="FIRST FIFTY · SHOPIFY" />

          <section className={booking.formside} aria-labelledby="first-fifty-title">
            <div className={booking.mobileTop}>
              <Link className={booking.logo} href="/" aria-label="Devotly home">
                <Image src="/logo.png" alt="Devotly" width={148} height={49} priority />
              </Link>
              <span className={booking.call}>FIRST FIFTY</span>
            </div>
            <div className={booking.team}>
              <div className={booking.avatars} aria-hidden="true">
                {[1, 2, 3, 4].map((person) => (
                  <Image key={person} src={`/book-a-call/team-${person}.jpg`} width={41} height={41} alt="" />
                ))}
              </div>
              <span>Our team will build and maintain your app.</span>
            </div>
            <p className={booking.eyebrow}>LIMITED SHOPIFY OFFER</p>
            <h1 id="first-fifty-title" className={styles.title}>
              Get a mobile app built for your store, <em>free for 3–6 months.</em>
            </h1>

            <div className={styles.spots} aria-live="polite">
              <div className={styles.spotsRow}>
                <span>Spots claimed</span>
                <b>{claimed}/{TOTAL_SPOTS}</b>
              </div>
              <div className={styles.spotsTrack} aria-hidden="true">
                <i style={{ width: `${Math.min(100, (claimed / TOTAL_SPOTS) * 100)}%` }} />
              </div>
            </div>

            {ready && claim ? (
              <div className={booking.ready} role="status">
                <h3>Spot {claim.spot}/{TOTAL_SPOTS} claimed</h3>
                <p>{claim.months} months free. We’ll reach out to build and maintain your Shopify mobile app.</p>
              </div>
            ) : ready && result != null ? (
              <form className={booking.form} onSubmit={submitClaim} noValidate>
                <p className={styles.resultKicker}>You unlocked</p>
                <p className={styles.resultValue}>{result} months free</p>
                <div className={booking.row}>
                  <div>
                    <label htmlFor="ff-name">Name</label>
                    <input id="ff-name" name="name" autoComplete="name" placeholder="Jane Doe" value={form.name}
                      onChange={(event) => setForm({ ...form, name: event.target.value })} required />
                  </div>
                  <div>
                    <label htmlFor="ff-store">Store link</label>
                    <input id="ff-store" name="storeUrl" inputMode="url" autoComplete="url" placeholder="yourbrand.com" value={form.storeUrl}
                      onChange={(event) => setForm({ ...form, storeUrl: event.target.value })} required />
                  </div>
                </div>
                <div className={booking.row}>
                  <div>
                    <label htmlFor="ff-email">Email</label>
                    <input id="ff-email" name="email" type="email" autoComplete="email" placeholder="jane@brand.com" value={form.email}
                      onChange={(event) => setForm({ ...form, email: event.target.value })} required />
                  </div>
                  <div>
                    <label htmlFor="ff-phone">Phone number</label>
                    <input id="ff-phone" name="phone" type="tel" autoComplete="tel" placeholder="(555) 555-5555" value={form.phone}
                      onChange={(event) => setForm({ ...form, phone: event.target.value })} required />
                  </div>
                </div>
                {formError && <p className={booking.fieldError}>{formError}</p>}
                <button className={booking.cta} type="submit" disabled={submitting}>
                  {submitting ? "Claiming…" : "Claim this offer"}
                </button>
              </form>
            ) : (
              <button className={booking.cta} type="button" onClick={() => setWheelOpen(true)} disabled={!ready || soldOut}>
                {soldOut ? "All 50 spots are claimed" : "Spin the wheel"}
              </button>
            )}

            <p className={booking.micro}>
              One spin per visitor. Offer for the first fifty Shopify brands.{" "}
              <Link href="/privacy">Privacy policy</Link>.
            </p>
          </section>
        </div>
      </main>

      {wheelOpen && (
        <div className={styles.overlay} role="presentation" onClick={() => { if (!spinning) setWheelOpen(false) }}>
          <div
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="wheel-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button className={styles.close} type="button" onClick={() => setWheelOpen(false)} disabled={spinning} aria-label="Close wheel">
              ×
            </button>
            <p className={styles.modalEyebrow}>FIRST FIFTY</p>
            <h2 id="wheel-title">{result != null ? `You unlocked ${result} months free.` : "Spin for 3–6 months free."}</h2>
            <div className={styles.wheelWrap}>
              <div className={styles.pointer} aria-hidden="true" />
              <div
                ref={wheelRef}
                className={styles.wheel}
                style={{
                  background: `conic-gradient(from -90deg, ${gradient})`,
                  transform: `rotate(${rotation}deg)`,
                }}
                aria-hidden="true"
              />
              <div className={styles.labels} aria-hidden="true">
                {SLICES.map((months, index) => {
                  const angle = index * SLICE_DEG + SLICE_DEG / 2 + labelAngle
                  return (
                    <span
                      key={`${months}-${index}`}
                      className={styles.sliceLabel}
                      style={{
                        transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(calc(var(--label-radius) * -1)) rotate(${-angle}deg)`,
                      }}
                    >
                      <b>{months}</b>
                      <small>mo</small>
                    </span>
                  )
                })}
              </div>
              <div className={styles.hub}>SPIN</div>
            </div>
            {result != null ? (
              <button className={booking.cta} type="button" onClick={() => setWheelOpen(false)}>
                Claim this offer
              </button>
            ) : (
              <button ref={spinButton} className={booking.cta} type="button" onClick={spin} disabled={spinning || soldOut}>
                {spinning ? "Spinning…" : "Spin the wheel"}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
