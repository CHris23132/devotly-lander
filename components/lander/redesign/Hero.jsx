"use client"

import { useEffect, useRef, useState } from "react"
import { Text, View } from "react-native-web"
import Image from "next/image"
import Logo from "../Logo"
import { AgentScene, RewardsScene } from "./OfferScenes"
import styles from "./Hero.module.css"

const links = [
  ["#pillars", "Product"],
  ["#how-it-works", "How it works"],
  ["#goals", "Campaigns"],
  ["#native-app", "Mobile app"],
]

const previews = [
  {
    image: "62d7d19802d197baa82ae41afe6f6dd94d0b9312fbfb22744d19fd9e7848c14a",
    alt: "Cherry Pop Vintage storefront showing vintage clothing",
  },
  {
    image: "575947212233c1090be6db1c7e235a8ff7816bdebd3854b7389785d65c5cf6f2",
    alt: "Cherry Pop Vintage offers and coupons",
  },
  {
    image: "79067edaf429497671b8a64ba5b0f69b48d6a9e58ce040c962e11ab6c48b86b5",
    alt: "Cherry Pop Vintage rewards screen showing a 250-point balance",
  },
]

const alerts = [
  { title: "New vintage just dropped", message: "Shop fresh finds from Cherry Pop Vintage.", position: "6% 25%", portrait: "36439572" },
  { title: "Your $30 offer is waiting", message: "Spend $150 and save $30 on your next order.", position: "92% 25%", portrait: "1239291" },
  { title: "You have 250 points", message: "You’re closer to a free vintage hat.", position: "6% 62%", portrait: "415829" },
]

export function RedesignNav() {
  const [open, setOpen] = useState(false)

  return (
    <header className={styles.header} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false)
        event.currentTarget.querySelector("button")?.focus()
      }
    }}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className={styles.navBar}>
        <Logo />
        <button className={styles.menuButton} type="button" aria-expanded={open}
          aria-controls="redesign-navigation" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="redesign-navigation" className={styles.navigation} data-open={open} aria-label="Primary">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href="#get-started" className={styles.primary} onClick={() => setOpen(false)}>Get started <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
  )
}

function PhoneScene({ step }) {
  const selected = step % previews.length
  const previous = step === 0 ? null : (step - 1) % previews.length
  const faces = previous === null ? [selected] : [previous, selected]

  return (
    <div className={styles.stage}>
      <div className={styles.orbit} aria-hidden="true" />
      <div className={styles.phone}>
        <div className={styles.rotor} key={selected} data-flipping={previous !== null}>
          <span className={`${styles.rail} ${styles.railLeft}`} aria-hidden="true" />
          <span className={`${styles.rail} ${styles.railRight}`} aria-hidden="true" />
          {faces.map((index, face) => (
            <div className={styles.face} key={face} data-back={face === 1}
              aria-hidden={previous !== null && face === 0 ? true : undefined}>
              <div className={styles.screen}>
                <Image src={`/demo-iphone/${previews[index].image}.png`} alt={previews[index].alt}
                  fill sizes="(max-width: 430px) 48vw, 232px" priority={previous === null} loading={previous === null ? undefined : "eager"} />
                <span className={styles.island} aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <ul className={styles.notificationStack} key={selected} data-switching={previous !== null}
        aria-label="Example Cherry Pop Vintage notifications">
        {alerts.map((_, index) => {
          const alert = alerts[(selected + index) % alerts.length]
          return (
            <li className={styles.notificationRow} key={alert.title} style={{ "--order": index }}>
              <Image className={styles.portrait} src={`/demo-iphone/portraits/${alert.portrait}.jpg`}
                width={40} height={40} alt="" />
              <div className={styles.notification}>
                <span className={styles.notificationIcon} aria-hidden="true">CP</span>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "#102a57", fontSize: 12, lineHeight: 14, fontWeight: "700" }}>{alert.title}</Text>
                  <Text style={{ color: "#364f75", fontSize: 10, lineHeight: 12, marginTop: 2 }}>{alert.message}</Text>
                </View>
                <span className={styles.thumbnail} aria-hidden="true" style={{
                  backgroundImage: `url(/demo-iphone/${previews[0].image}.png)`,
                  backgroundPosition: alert.position,
                }} />
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

const scenes = [
  { label: "Mobile app", feature: "Mobile App Built For You", description: "Your own iOS & Android app for your shoppers",
    headline: "A mobile app of your own for", accent: "Shopify Stores", duration: 7000, steps: [2300, 4600] },
  { label: "AI Agent Workforce", feature: "AI Agent Workforce", description: "Conversion Agent, Retention Agent, AOV/LTV Agent",
    headline: "Bring shoppers back with your own", accent: "AI Agents", duration: 7000, steps: [1000, 2800, 3900, 6100] },
  { label: "Rewards", feature: "Rewards Programs", description: "Points, VIP Tiers, Referrals, Reviews",
    headline: "Give customers a reason to", accent: "Keep Coming Back", duration: 6000, steps: [] },
]

export default function RedesignHero() {
  const [scene, setScene] = useState({ index: 0, step: 0, run: 0 })
  const [playing, setPlaying] = useState(true)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)
  const visual = useRef(null)
  const clock = useRef({ run: 0, elapsed: 0 })
  const lastFrames = useRef([{ run: 0, step: 0 }, { run: 0, step: 0 }, { run: 0, step: 0 }])
  const running = playing && !reduceMotion && !hovered && visible

  function switchScene(index) {
    const run = clock.current.run + 1
    clock.current = { run, elapsed: 0 }
    setScene({ index, step: 0, run })
  }

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const syncPreference = () => {
      setReduceMotion(preference.matches)
      if (preference.matches) switchScene(0)
    }
    syncPreference()
    preference.addEventListener("change", syncPreference)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(visual.current)
    return () => {
      preference.removeEventListener("change", syncPreference)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    lastFrames.current[scene.index] = scene
  }, [scene])

  useEffect(() => {
    if (!running) return
    const { duration, steps } = scenes[scene.index]
    const next = steps[scene.step] ?? duration
    const currentClock = clock.current
    const startedAt = currentClock.elapsed
    const remaining = Math.max(0, next - startedAt)
    const start = performance.now()
    const timeout = window.setTimeout(() => {
      if (next === duration) {
        switchScene((scene.index + 1) % scenes.length)
      } else {
        currentClock.elapsed = next
        setScene({ ...scene, step: scene.step + 1 })
      }
    }, remaining)
    return () => {
      window.clearTimeout(timeout)
      currentClock.elapsed = Math.max(currentClock.elapsed, Math.min(next, startedAt + performance.now() - start))
    }
  }, [running, scene])

  return (
    <section className={styles.hero} aria-labelledby="redesign-title">
      <div className={styles.layout}>
        <View dataSet={{ heroPart: "copy" }}>
          <h1 id="redesign-title" className={styles.sceneHeadlines}>
            {scenes.map(({ label, headline, accent }, index) => (
              <span key={label} data-active={scene.index === index} aria-hidden={scene.index !== index}>
                {headline} <em>{accent}</em>
              </span>
            ))}
          </h1>
          <ul className={styles.featureList} role="list" aria-label="Devotly features">
            {scenes.map(({ label, feature, description }, index) => (
              <li key={label} data-active={index === scene.index}>
                <span className={styles.featureNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <strong>{feature}</strong>
                  <span>{description}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className={styles.actions}>
            <a className={styles.primary} href="#get-started">Get started <span aria-hidden="true">↗</span></a>
            <a className={styles.secondary} href="#how-it-works">See how it works</a>
          </div>
        </View>

        <figure className={styles.demo} ref={visual} data-paused={!running}
          onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true) }}
          onPointerLeave={() => setHovered(false)}>

          <div className={styles.sceneSlot} id="devotly-hero-preview">
            {scenes.map(({ label }, index) => {
              const frame = scene.index === index ? scene : lastFrames.current[index]
              return <div key={label} className={styles.scenePanel} data-active={scene.index === index}
                aria-hidden={scene.index !== index}>
                {index === 0 && <PhoneScene key={frame.run} step={frame.step} />}
                {index === 1 && <AgentScene key={frame.run} phase={frame.step} />}
                {index === 2 && <RewardsScene key={frame.run} />}
              </div>
            })}
          </div>
          {!reduceMotion && (
            <figcaption className={styles.controls}>
              <div className={styles.sceneDots} role="group" aria-label="Hero previews">
                {scenes.map(({ label }, index) => (
                  <button type="button" key={label} aria-label={label} aria-pressed={scene.index === index}
                    aria-controls="devotly-hero-preview" onClick={() => {
                      if (index !== scene.index) switchScene(index)
                    }} />
                ))}
              </div>
              <button type="button" className={styles.playback} onClick={() => setPlaying(!playing)}
                aria-label={playing ? "Pause hero rotation" : "Play hero rotation"}>
                <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
              </button>
            </figcaption>
          )}
        </figure>
      </div>
    </section>
  )
}
