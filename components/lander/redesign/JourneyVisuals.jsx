"use client"

import { useEffect, useId, useRef, useState } from "react"
import Image from "next/image"
import styles from "./Journey.module.css"

function PhoneVisual({ visual }) {
  return (
    <div className={styles.phoneVisual} data-kind={visual.kind}>
      <div className={styles.device}>
        <div className={styles.deviceScreen}>
          <Image src={`/demo-iphone/${visual.screen}.png`} alt={visual.alt} fill sizes="180px" />
          <span className={styles.deviceIsland} aria-hidden="true" />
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
        </div>
      </div>
      {visual.chip && <div className={styles.phoneChip}><span aria-hidden="true">✓</span> {visual.chip}</div>}
      {visual.kind === "push" && (
        <div className={styles.phoneOverlay}>
          <small>{visual.label}</small>
          <strong>{visual.title}</strong>
          <p>{visual.detail}</p>
        </div>
      )}
      {visual.kind === "listing" && (
        <div className={styles.phoneOverlay}>
          <small>{visual.label}</small>
          <div className={styles.listing}>
            <span className={styles.appIcon} aria-hidden="true">CP</span>
            <strong>{visual.title}</strong>
            <span className={styles.getPill}>{visual.action}</span>
          </div>
          <span className={styles.stars} role="img" aria-label={visual.ratingLabel}>★★★★★</span>
        </div>
      )}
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

export default function JourneyVisual({ chapter, index, animate = false, wide = false }) {
  const visual = chapter.steps[index].visual
  if (chapter.id === "native-app" || visual.kind === "welcome") return <PhoneVisual visual={visual} />
  if (chapter.id === "goals") return <AgentVisual chapter={chapter} index={index} wide={wide} />
  return <LoyaltyVisual visual={visual} animate={animate} />
}
