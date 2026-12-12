"use client"

import { useEffect, useState } from "react"
import { Text, View } from "react-native-web"
import Image from "next/image"
import Logo from "../Logo"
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

export default function RedesignHero() {
  const [{ selected, previous }, setPreview] = useState({ selected: 0, previous: null })
  const [playing, setPlaying] = useState(true)
  const [reduceMotion, setReduceMotion] = useState(false)
  const faces = previous === null ? [selected] : [previous, selected]

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const syncPreference = () => setReduceMotion(preference.matches)
    syncPreference()
    preference.addEventListener("change", syncPreference)
    return () => preference.removeEventListener("change", syncPreference)
  }, [])

  useEffect(() => {
    if (!playing || reduceMotion) return
    const timeout = window.setTimeout(() => {
      setPreview({ selected: (selected + 1) % previews.length, previous: selected })
    }, 5500)
    return () => window.clearTimeout(timeout)
  }, [playing, reduceMotion, selected])

  return (
    <section className={styles.hero} aria-labelledby="redesign-title">
      <div className={styles.layout}>
        <View dataSet={{ heroPart: "copy" }}>
          <h1 id="redesign-title">Win back customers.<br /> <em>Keep them coming back.</em></h1>
          <p className={styles.lede}>
            Turn one-time shoppers into lifelong customers with automated retention campaigns, loyalty rewards, and a mobile app built for your Shopify store.
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#get-started">Get started <span aria-hidden="true">↗</span></a>
            <a className={styles.secondary} href="#how-it-works">See how it works</a>
          </div>
        </View>

        <figure className={styles.demo}>
          <div className={styles.stage} id="devotly-phone-preview" aria-live={playing && !reduceMotion ? "off" : "polite"}>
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
          <figcaption className={styles.controls}>
            {!reduceMotion && (
              <button type="button" className={styles.playback} onClick={() => setPlaying(!playing)}
                aria-label={playing ? "Pause automatic screen rotation" : "Play automatic screen rotation"}
                title={playing ? "Pause automatic screen rotation" : "Play automatic screen rotation"}>
                <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
              </button>
            )}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
