"use client"

import { useEffect, useId, useRef, useState } from "react"
import Image from "next/image"
import styles from "./Journey.module.css"

function CpIcon({ className }) {
  return (
    <span className={className || styles.cpIcon} aria-hidden="true">CP</span>
  )
}

function StatusBar({ variant = "ios" }) {
  return (
    <div className={styles.statusBar} data-variant={variant} aria-hidden="true">
      <span className={styles.statusTime}>9:41</span>
      <span className={styles.statusIcons}>
        <svg viewBox="0 0 17 12" width="14" height="10"><rect x="0" y="7" width="3" height="5" rx="0.5" fill="currentColor" /><rect x="4.5" y="4.5" width="3" height="7.5" rx="0.5" fill="currentColor" /><rect x="9" y="2" width="3" height="10" rx="0.5" fill="currentColor" /><rect x="13.5" y="0" width="3" height="12" rx="0.5" fill="currentColor" /></svg>
        <svg viewBox="0 0 16 12" width="13" height="10"><path d="M8 2.2c1.9 0 3.6.7 4.9 1.9l1.1-1.2A8.3 8.3 0 0 0 8 .6 8.3 8.3 0 0 0 2 2.9l1.1 1.2A6.6 6.6 0 0 1 8 2.2Zm0 3.4c1 0 1.9.4 2.6 1l1.1-1.2A5 5 0 0 0 8 4a5 5 0 0 0-3.7 1.4L5.4 6.6A3.3 3.3 0 0 1 8 5.6Zm0 3.3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z" fill="currentColor" /></svg>
        <svg viewBox="0 0 25 12" width="20" height="10"><rect x="0.5" y="0.5" width="21" height="11" rx="2.2" stroke="currentColor" fill="none" strokeOpacity=".45" /><rect x="2" y="2" width="15" height="8" rx="1.2" fill="currentColor" /><path d="M23 4v4a2 2 0 0 0 0-4Z" fill="currentColor" fillOpacity=".45" /></svg>
      </span>
    </div>
  )
}

function DeviceFrame({ children, variant = "ios", tilt = 0, className }) {
  return (
    <div className={`${styles.device} ${className || ""}`} data-variant={variant} style={tilt ? { "--device-tilt": `${tilt}deg` } : undefined}>
      <div className={styles.deviceScreen}>
        {variant === "ios" ? <span className={styles.deviceIsland} aria-hidden="true" /> : <span className={styles.devicePunch} aria-hidden="true" />}
        {children}
      </div>
    </div>
  )
}

function RatingBars({ accent = "#f5a623", tall = [88, 42, 18, 8, 4] }) {
  return (
    <ol className={styles.ratingBars} aria-hidden="true">
      {[5, 4, 3, 2, 1].map((star, index) => (
        <li key={star}>
          <span>{star}</span>
          <span className={styles.ratingTrack}><span style={{ width: `${tall[index]}%`, background: accent }} /></span>
        </li>
      ))}
    </ol>
  )
}

function ScreenshotStrip({ screenshots }) {
  return (
    <div className={styles.shotStrip} aria-hidden="true">
      {screenshots.map((shot) => (
        <div className={styles.shotCard} key={shot.src}>
          <Image src={shot.src} alt="" width={120} height={212} />
        </div>
      ))}
    </div>
  )
}

function AppStoreListing({ visual }) {
  const { ios, appName, subtitle, developer, screenshots } = visual
  return (
    <DeviceFrame variant="ios" tilt={-4} className={styles.listingPhone}>
      <div className={styles.storeListing} data-store="ios">
        <StatusBar />
        <div className={styles.storeNav} aria-hidden="true">
          <span className={styles.storeBack}>‹</span>
          <svg className={styles.storeShare} viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
            <path fill="currentColor" d="M12 3.2 7.8 7.4l1.1 1.1L11.2 6v8.3h1.6V6l2.3 2.5 1.1-1.1zm-6.5 9.3v5.8c0 .7.6 1.3 1.3 1.3h10.4c.7 0 1.3-.6 1.3-1.3v-5.8h-1.5v5.6H7v-5.6z" />
          </svg>
        </div>
        <div className={styles.storeHeader}>
          <CpIcon className={styles.storeAppIcon} />
          <div className={styles.storeCopy}>
            <strong>{appName}</strong>
            <p>{subtitle}</p>
            <small>{developer}</small>
            <div className={styles.storeGet}>
              <span>GET</span>
              <small>In-App Purchases</small>
            </div>
          </div>
        </div>
        <div className={styles.storeStats}>
          <div>
            <strong>{ios.rating}</strong>
            <em aria-hidden="true">★★★★★</em>
            <span>{ios.ratingsCount}</span>
          </div>
          <div>
            <strong>{ios.age}</strong>
            <span>Years Old</span>
          </div>
          <div>
            <strong>{ios.category}</strong>
            <span>Category</span>
          </div>
          <div>
            <strong>{ios.language}</strong>
            <span>Language</span>
          </div>
        </div>
        <ScreenshotStrip screenshots={screenshots} />
        <div className={styles.storeReviews}>
          <div className={styles.storeReviewsHead}>
            <strong>Ratings & Reviews</strong>
            <span>{ios.rating}</span>
          </div>
          <div className={styles.storeStars} aria-hidden="true">★★★★★</div>
          <RatingBars />
          <article className={styles.reviewCard}>
            <div className={styles.reviewMeta}>
              <span aria-hidden="true">★★★★★</span>
              <time>{ios.review.date}</time>
            </div>
            <strong>{ios.review.title}</strong>
            <p>{ios.review.body}</p>
            <small>{ios.review.author}</small>
          </article>
        </div>
        <div className={styles.storeFooterRows} aria-hidden="true">
          <span>What’s New</span>
          <span>App Privacy</span>
        </div>
      </div>
    </DeviceFrame>
  )
}

function PlayStoreListing({ visual }) {
  const { android, appName, developer, screenshots } = visual
  return (
    <DeviceFrame variant="android" tilt={4} className={styles.listingPhone}>
      <div className={styles.storeListing} data-store="android">
        <StatusBar variant="android" />
        <div className={styles.playNav} aria-hidden="true">
          <span>←</span>
          <span className={styles.playNavRight}>
            <svg viewBox="0 0 24 24" width="12" height="12"><circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m16 16 3.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            <span>⋮</span>
          </span>
        </div>
        <div className={styles.playHeader}>
          <CpIcon className={styles.storeAppIcon} />
          <div className={styles.storeCopy}>
            <strong>{appName}</strong>
            <small>{developer}</small>
            <p>Contains ads · In-app purchases</p>
          </div>
        </div>
        <div className={styles.playStats}>
          <div>
            <strong>{android.rating} ★</strong>
            <span>{android.reviewsCount}</span>
          </div>
          <div>
            <strong>{android.downloads}</strong>
            <span>Downloads</span>
          </div>
          <div>
            <strong>3+</strong>
            <span>{android.contentRating}</span>
          </div>
        </div>
        <button type="button" className={styles.playInstall} tabIndex={-1}>Install</button>
        <ScreenshotStrip screenshots={screenshots} />
        <div className={styles.playAbout} aria-hidden="true">
          <strong>About this app</strong>
          <span>›</span>
        </div>
        <div className={styles.storeReviews} data-store="android">
          <strong>Ratings and reviews</strong>
          <div className={styles.playRatingRow}>
            <span className={styles.playScore}>{android.rating}</span>
            <div>
              <div className={styles.storeStars} data-tone="green" aria-hidden="true">★★★★★</div>
              <RatingBars accent="#01875f" tall={[82, 48, 22, 10, 5]} />
            </div>
          </div>
          <article className={styles.playReview}>
            <span className={styles.playAvatar} aria-hidden="true">{android.review.author[0]}</span>
            <div>
              <div className={styles.reviewMeta}>
                <strong>{android.review.author}</strong>
                <time>{android.review.date}</time>
              </div>
              <div className={styles.storeStars} data-tone="green" aria-hidden="true">★★★★★</div>
              <p>{android.review.body}</p>
            </div>
          </article>
        </div>
        <div className={styles.storeFooterRows} data-store="android" aria-hidden="true">
          <span>Data safety</span>
        </div>
      </div>
    </DeviceFrame>
  )
}

function PushNotifications({ visual }) {
  return (
    <ul className={styles.pushStack} aria-label="Example Cherry Pop Vintage push notifications">
      {visual.notifications.map((note, index) => (
        <li key={note.title} style={{ "--order": index }}>
          <CpIcon />
          <div className={styles.pushCopy}>
            <span className={styles.pushAppName}>{visual.appName}</span>
            <strong>{note.title}</strong>
            <p>{note.body}</p>
          </div>
          <div className={styles.pushAside}>
            <span>NOW</span>
            <Image className={styles.pushThumb} src={note.image} alt="" width={44} height={44} />
          </div>
        </li>
      ))}
    </ul>
  )
}

function PhoneVisual({ visual }) {
  if (visual.kind === "stores") {
    return (
      <div className={styles.storesVisual} data-kind="stores">
        <AppStoreListing visual={visual} />
        <PlayStoreListing visual={visual} />
        <div className={styles.storesBadge}><span aria-hidden="true">✓</span> {visual.badge}</div>
      </div>
    )
  }

  if (visual.kind === "splash") {
    return (
      <div className={styles.phoneVisual} data-kind="splash">
        <DeviceFrame>
          <div className={styles.splashScreen}>
            <Image src="/assets/cherrylogo1.png" alt={visual.alt} width={128} height={128} className={styles.splashLogo} />
            <strong>{visual.brand}</strong>
          </div>
        </DeviceFrame>
        {visual.chip && <div className={styles.phoneChip}><span aria-hidden="true">✓</span> {visual.chip}</div>}
      </div>
    )
  }

  if (visual.kind === "push") {
    return (
      <div className={styles.pushVisual} data-kind="push">
        <DeviceFrame className={styles.pushPhone}>
          <Image src={`/demo-iphone/${visual.screen}.png`} alt={visual.alt} fill sizes="180px" />
        </DeviceFrame>
        <PushNotifications visual={visual} />
      </div>
    )
  }

  return (
    <div className={styles.phoneVisual} data-kind={visual.kind}>
      <DeviceFrame>
        {visual.screen && (
          <Image src={`/demo-iphone/${visual.screen}.png`} alt={visual.alt} fill sizes="180px" />
        )}
        {visual.kind === "welcome" && (
          <div className={styles.welcomePopup}>
            <div className={styles.welcomeSheet}>
              <strong>{visual.title}</strong>
              <p>{visual.detail}</p>
              <div className={styles.scratchTiles} aria-hidden="true">
                <span>✦</span><span>✦</span><span>✦</span>
              </div>
            </div>
          </div>
        )}
        {visual.kind === "sign-in" && (
          <div className={styles.signIn}>
            <small>{visual.label}</small>
            <strong>{visual.title}</strong>
            <span>{visual.action}</span>
          </div>
        )}
      </DeviceFrame>
      {visual.chip && <div className={styles.phoneChip}><span aria-hidden="true">✓</span> {visual.chip}</div>}
      {visual.chips?.map((chip, index) => (
        <div className={styles.phoneChip} data-stack={index} key={chip}>
          <span aria-hidden="true">✓</span> {chip}
        </div>
      ))}
    </div>
  )
}

function AgentVisual({ chapter, index, wide }) {
  const marker = useId()
  const paths = [20, 60, 100].map((end) => `M 39 60 C 47 60 47 ${end} 55 ${end}`)
  return (
    <div className={styles.agentVisual} data-wide={wide}>
      <svg className={styles.agentArrows} viewBox="0 0 100 120" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <marker id={marker} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#316ecb" />
          </marker>
        </defs>
        {paths.map((path, order) => (
          <path key={path} d={path}
            data-selected={order === index} markerEnd={`url(#${marker})`} />
        ))}
      </svg>
      <div className={styles.agentPanel}>
        <span className={styles.visualIcon} aria-hidden="true">✦</span>
        <strong>{chapter.visualTitle}</strong>
        <ul>
          {chapter.steps.map(({ visual }, order) => (
            <li key={visual.agent} data-selected={order === index}>{visual.agent}</li>
          ))}
        </ul>
      </div>
      <ul className={styles.segments}>
        {chapter.steps.map(({ visual }, order) => (
          <li key={visual.group} data-selected={order === index}>
            <strong>{visual.group}</strong>
            <div className={styles.journeyAvatars} aria-hidden="true">
              {visual.portraits.map((portrait, avatarIndex) => (
                <span key={portrait} style={{ "--avatar": avatarIndex }}>
                  {visual.initials[avatarIndex]}
                  <Image src={`/demo-iphone/agents/${portrait}.jpg`} alt="" width={24} height={24}
                    onError={(event) => { event.currentTarget.hidden = true }} />
                </span>
              ))}
            </div>
            {order === index && <p><small>{visual.channel}</small>{visual.message}</p>}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Points({ balance, animate }) {
  const [count, setCount] = useState(balance)
  const frame = useRef(null)

  useEffect(() => {
    if (!animate) return
    const start = performance.now()
    function update(now) {
      const progress = Math.min(1, (now - start) / 600)
      setCount(Math.round(balance * (1 - (1 - progress) ** 3)))
      if (progress < 1) frame.current = requestAnimationFrame(update)
    }
    frame.current = requestAnimationFrame(update)
    return () => cancelAnimationFrame(frame.current)
  }, [animate, balance])

  return <strong className={styles.pointValue} aria-label={balance.toLocaleString("en-US")}>{count.toLocaleString("en-US")}</strong>
}

function LoyaltyVisual({ visual, animate }) {
  return (
    <div className={styles.loyaltyVisual}>
      <div className={styles.memberHeader}>
        <Image src="/demo-iphone/portraits/36439572.jpg" width={52} height={52} alt="" />
        <strong>{visual.label}</strong>
      </div>
      {visual.kind === "points" && <Points balance={visual.balance} animate={animate} />}
      {visual.kind === "tiers" && (
        <div>
          <div className={styles.tierTrack} data-animate={animate} aria-hidden="true"><span /></div>
          <ol className={styles.tierLabels}>{visual.tiers.map((tier) => <li key={tier}>{tier}</li>)}</ol>
          <p>{visual.detail}</p>
        </div>
      )}
      {visual.kind === "referrals" && (
        <div className={styles.referralPair}><strong>{visual.give}</strong><span aria-hidden="true">↔</span><strong>{visual.get}</strong></div>
      )}
      {visual.kind === "reviews" && (
        <div className={styles.review}>
          <span className={styles.reviewPhoto} aria-hidden="true"
            style={{ backgroundImage: `url(/demo-iphone/${visual.photo}.png)` }} />
          <div>
            <span className={styles.stars} role="img" aria-label={visual.ratingLabel}>★★★★★</span>
            <p>“{visual.detail}”</p>
          </div>
        </div>
      )}
    </div>
  )
}

function RewardsPanel({ visual }) {
  const shell = useRef(null)
  const scaler = useRef(null)
  const panel = useRef(null)
  const format = (value) => value.toLocaleString("en-US")

  useEffect(() => {
    const shellElement = shell.current
    const scalerElement = scaler.current
    const panelElement = panel.current
    if (!shellElement || !scalerElement || !panelElement) return

    function fit() {
      const designWidth = panelElement.offsetWidth
      const designHeight = panelElement.offsetHeight
      if (!designWidth || !designHeight) return
      const scale = Math.min(1, shellElement.clientWidth / designWidth, shellElement.clientHeight / designHeight)
      const safe = Number.isFinite(scale) && scale > 0 ? scale : 1
      scalerElement.style.width = `${designWidth * safe}px`
      scalerElement.style.height = `${designHeight * safe}px`
      panelElement.style.setProperty("--rp-scale", safe.toFixed(4))
    }

    const observer = new ResizeObserver(fit)
    observer.observe(shellElement)
    observer.observe(panelElement)
    fit()
    if (document.fonts?.ready) document.fonts.ready.then(fit).catch(() => {})
    return () => observer.disconnect()
  }, [])

  return (
    <div className={styles.rewardsPanelShell} ref={shell}>
      <div className={styles.rewardsPanelScaler} ref={scaler}>
        <article className={styles.rewardsPanel} ref={panel}>
          <header className={styles.rewardsPanelHead}>
            <p>{visual.brand}</p>
            <span className={styles.rewardsPanelClose} aria-hidden="true">×</span>
          </header>

          <div className={styles.rewardsPanelProfile}>
            <span className={styles.rewardsPanelAvatar} aria-hidden="true">{visual.member.initials}</span>
            <div>
              <strong>{visual.member.name}</strong>
              <p>{visual.member.status}</p>
            </div>
          </div>

          <div className={styles.rewardsPanelStats}>
            <div>
              <strong>{format(visual.balance)}</strong>
              <span>Balance</span>
            </div>
            <div>
              <strong>{format(visual.lifetime)}</strong>
              <span>Lifetime</span>
            </div>
          </div>

          <div className={styles.rewardsPanelUnlock}>
            <div className={styles.rewardsPanelUnlockTop}>
              <div>
                <small>Next unlock</small>
                <strong>{visual.nextUnlock.label}</strong>
                <p>{visual.nextUnlock.remaining}</p>
              </div>
              <span>{visual.nextUnlock.unlocked}</span>
            </div>
            <div className={styles.rewardsPanelProgress} aria-hidden="true">
              <span style={{ width: `${visual.nextUnlock.progress * 100}%` }} />
            </div>
          </div>

          <div className={styles.rewardsPanelLists}>
            <section>
              <h3>Ways to earn</h3>
              <ul>
                {visual.waysToEarn.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <p>{item.detail}</p>
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h3>Rewards</h3>
              <ul>
                {visual.rewards.map((item) => (
                  <li key={item.title}>
                    <div>
                      <strong>{item.title}</strong>
                      <p data-unlocked={item.unlocked || undefined}>{item.status}</p>
                    </div>
                    <span>{item.cost}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className={styles.rewardsPanelRedeem}>
            <div>
              <strong>Custom redeem</strong>
              <p>{visual.redeem.rate}</p>
            </div>
            <span>{visual.redeem.action}</span>
          </div>
        </article>
      </div>
    </div>
  )
}

export function PlatformMarks() {
  return (
    <div className={styles.platformMarks} aria-label="Available on iOS and Android">
      <span className={styles.platformMark}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path fill="currentColor" d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
        iOS
      </span>
      <span className={styles.platformMark}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path fill="currentColor" d="M6 18c0 .55.45 1 1 1h1v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h2v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h1c.55 0 1-.45 1-1V8H6v10zM3.5 8C2.67 8 2 8.67 2 9.5v7c0 .83.67 1.5 1.5 1.5S5 17.33 5 16.5v-7C5 8.67 4.33 8 3.5 8zm17 0c-.83 0-1.5.67-1.5 1.5v7c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-7c0-.83-.67-1.5-1.5-1.5zm-4.97-5.84.31-.31c.18-.18.18-.49 0-.67a.48.48 0 0 0-.68 0l-.36.36A6.9 6.9 0 0 0 12 1c-.96 0-1.87.2-2.7.54l-.36-.36a.48.48 0 0 0-.68 0 .48.48 0 0 0 0 .67l.31.31A6.98 6.98 0 0 0 5 8h14a6.98 6.98 0 0 0-3.47-5.84zM10 5.5a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5zm4 0a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5z" />
        </svg>
        Android
      </span>
    </div>
  )
}

export default function JourneyVisual({ chapter, index, animate = false, wide = false, intro = false }) {
  const visual = intro && chapter.introVisual ? chapter.introVisual : chapter.steps[index].visual
  if (visual.kind === "rewards-panel") return <RewardsPanel visual={visual} />
  if (chapter.id === "native-app" || visual.kind === "welcome") return <PhoneVisual visual={visual} />
  if (chapter.id === "goals") return <AgentVisual chapter={chapter} index={index} wide={wide} />
  return <LoyaltyVisual visual={visual} animate={animate} />
}
