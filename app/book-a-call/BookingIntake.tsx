"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState, type FormEvent } from "react"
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

type Details = { firstName: string; workEmail: string; storeUrl: string }
type Field = keyof Details
type Errors = Partial<Record<Field, string>>

function StorePreview({ designCall }: { designCall: boolean }) {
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
        <span className={styles.call}>{designCall ? "FREE DESIGN CALL" : "BOOK A CALL"} · 20 MIN</span>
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

const fields = [
  { name: "firstName", label: "First name", type: "text", complete: "given-name", placeholder: "Jane", limit: 80 },
  { name: "workEmail", label: "Work email", type: "email", complete: "email", placeholder: "jane@brand.com", limit: 254 },
  { name: "storeUrl", label: "Shopify store URL", type: "text", complete: "url", placeholder: "yourbrand.com", limit: 2048 },
] as const

function validate(details: Details): Errors {
  const errors: Errors = {}
  if (!details.firstName.trim()) errors.firstName = "Enter your first name."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.workEmail.trim())) errors.workEmail = "Enter a valid email address."
  try {
    const value = details.storeUrl.trim()
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(value) ? value : `https://${value}`)
    if (!["http:", "https:"].includes(url.protocol) || !url.hostname.includes(".") || url.username || url.password) {
      errors.storeUrl = "Enter your store’s web address."
    }
  } catch {
    errors.storeUrl = "Enter your store’s web address."
  }
  return errors
}

export default function BookingIntake({
  designCall,
  interest,
  bookingUrl,
}: {
  designCall: boolean
  interest?: string
  bookingUrl: string | null
}) {
  const [details, setDetails] = useState<Details>({ firstName: "", workEmail: "", storeUrl: "" })
  const [interests, setInterests] = useState<string[]>(() =>
    products.some(({ name }) => name === interest) && interest ? [interest] : designCall ? ["Mobile App"] : [],
  )
  const [errors, setErrors] = useState<Errors>({})
  const [ready, setReady] = useState(false)
  const readyHeading = useRef<HTMLHeadingElement>(null)
  const firstInput = useRef<HTMLInputElement>(null)
  const returnFocus = useRef(false)

  useEffect(() => {
    if (ready) readyHeading.current?.focus()
    else if (returnFocus.current) {
      firstInput.current?.focus()
      returnFocus.current = false
    }
  }, [ready])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(details)
    setErrors(nextErrors)
    const invalid = fields.find(({ name }) => nextErrors[name])
    if (invalid) {
      event.currentTarget.querySelector<HTMLInputElement>(`[name="${invalid.name}"]`)?.focus()
      return
    }
    setReady(true)
  }

  function renderField(field: (typeof fields)[number]) {
    const { name, label, type, complete, placeholder, limit } = field
    return (
      <div key={name}>
        <label htmlFor={name}>{label}</label>
        <input ref={name === "firstName" ? firstInput : undefined} id={name} name={name} type={type}
          inputMode={name === "storeUrl" ? "url" : undefined} autoComplete={complete} placeholder={placeholder}
          maxLength={limit} value={details[name]} required aria-invalid={errors[name] ? true : undefined}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
          onChange={(event) => {
            setDetails({ ...details, [name]: event.target.value })
            if (errors[name]) setErrors({ ...errors, [name]: undefined })
          }} />
        {errors[name] && <p className={styles.fieldError} id={`${name}-error`}>{errors[name]}</p>}
      </div>
    )
  }

  return (
    <div className={styles.canvas}>
      <main className={styles.page}>
        <div className={styles.grid}>
          <StorePreview designCall={designCall} />
          <section className={styles.formside} aria-labelledby="booking-title">
            <div className={styles.mobileTop}>
              <Link className={styles.logo} href="/" aria-label="Devotly home">
                <Image src="/logo.png" alt="Devotly" width={148} height={49} priority />
              </Link>
              <span className={styles.call}>{designCall ? "FREE DESIGN CALL" : "BOOK A CALL"} · 20 MIN</span>
            </div>
            <div className={styles.team}>
              <div className={styles.avatars} aria-hidden="true">
                {[1, 2, 3, 4].map((person) => (
                  <Image key={person} src={`/book-a-call/team-${person}.jpg`} width={41} height={41} alt="" />
                ))}
              </div>
              <span>A 20-minute call with our team.</span>
            </div>
            <p className={styles.eyebrow}>TELL US ABOUT YOUR STORE</p>
            <h1 id="booking-title">See what Devotly could do for <em>your brand.</em></h1>
            {ready ? (
              <div className={styles.ready}>
                <h3 ref={readyHeading} tabIndex={-1}>Ready to choose a time, <em>{details.firstName.trim()}.</em></h3>
                <p>{bookingUrl
                  ? `Choose a time to talk about ${details.storeUrl.trim()}${interests.length ? " and the products you picked." : "."}`
                  : "Online scheduling is currently unavailable. Your details are still on this page."}</p>
                {interests.length > 0 && (
                  <ul className={styles.picked} aria-label="Selected interests">
                    {interests.map((name) => <li key={name}><span>{name}</span></li>)}
                  </ul>
                )}
                {bookingUrl && <a className={styles.cta} href={bookingUrl} rel="noopener noreferrer" target="_blank">Choose a time ↗</a>}
                <button type="button" onClick={() => { returnFocus.current = true; setReady(false) }}>← Edit my details</button>
              </div>
            ) : (
              <form className={styles.form} method="post" noValidate onSubmit={submit}>
                <div className={styles.row}>{fields.slice(0, 2).map(renderField)}</div>
                {renderField(fields[2])}
                <fieldset>
                  <legend>I’m interested in <span>(select all that apply)</span></legend>
                  <div className={styles.chips}>
                    {products.map(({ name }) => (
                      <button type="button" key={name} className={`${styles.chip} ${interests.includes(name) ? styles.on : ""}`}
                        aria-pressed={interests.includes(name)}
                        onClick={() => setInterests((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name])}>
                        {name}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <button className={styles.cta} type="submit">Continue to choose a time <span aria-hidden="true">↗</span></button>
              </form>
            )}
            <p className={styles.micro}>By booking you agree to our <Link href="/privacy">privacy policy</Link>.</p>
          </section>
        </div>
      </main>
    </div>
  )
}
