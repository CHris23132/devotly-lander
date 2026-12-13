"use client"

import { useId } from "react"
import Image from "next/image"
import styles from "./OfferScenes.module.css"

// Demo copy and customer segments.
const workforce = {
  title: "AI Agent Workforce",
  agents: ["Conversion Agent", "Retention Agent", "Order Value Agent"],
  statuses: [
    "Analyzing your customers…",
    "Segmenting by behavior…",
    "Writing the right offer for each group…",
    "Sending — every group gets its own message.",
    "All three messages sent.",
  ],
  buckets: [
    { label: "About to churn", count: 128, channel: "Email", icon: "✉", message: "We miss you — $30 off your next order",
      portraits: ["women-12", "men-23", "women-44", "men-36"], initials: ["AL", "TM", "NK", "RS"] },
    { label: "Cart abandoners", count: 86, channel: "SMS", icon: "💬", message: "Your cart’s waiting. Finish checkout and earn 250 bonus points.",
      portraits: ["women-25", "men-41", "women-56", "men-60"], initials: ["JB", "DL", "SK", "MP"] },
    { label: "Active Shoppers", count: 214, channel: "Push", icon: "🔔", message: "Early access: new vintage just dropped",
      portraits: ["women-63", "men-71", "women-79", "men-85"], initials: ["AZ", "CB", "EL", "KT"] },
  ],
}

const paths = [
  "M 239 210 C 268 210 282 70 324 70",
  "M 239 210 H 324",
  "M 239 210 C 268 210 282 350 324 350",
]

export function AgentScene({ phase }) {
  const marker = useId()
  return (
    <div className={styles.agentScene} aria-label="AI agents segment customers and send tailored messages">
      <svg className={styles.connections} viewBox="0 0 600 420" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <marker id={marker} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#3b73d3" />
          </marker>
        </defs>
        {paths.map((path, index) => (
          <g key={path} style={{ "--order": index }}>
            <path className={styles.arrow} d={path} pathLength="100" markerEnd={`url(#${marker})`} />
            <path className={styles.signal} d={path} pathLength="100" />
            <foreignObject className={styles.flight} style={{ offsetPath: `path("${path}")` }} x="-27" y="-10" width="54" height="20">
              <span>{workforce.buckets[index].icon} {workforce.buckets[index].channel}</span>
            </foreignObject>
          </g>
        ))}
      </svg>
      <div className={styles.agentCard} data-phase={phase}>
        <div className={styles.agentIcon} aria-hidden="true">✦</div>
        <h2>{workforce.title}</h2>
        <ul className={styles.agentChips}>
          {workforce.agents.map((agent, index) => (
            <li key={agent} style={{ "--agent-order": [1, 0, 2][index] }}>{agent}</li>
          ))}
        </ul>
        <p className={styles.status}>{workforce.statuses[phase]} {phase < 4 && <span aria-hidden="true">•••</span>}</p>
      </div>
      <ul className={styles.buckets}>
        {workforce.buckets.map(({ label, count, channel, icon, message, portraits, initials }, index) => (
          <li className={styles.bucketSlot} key={label} style={{ "--order": index }}>
            <div className={styles.bucket}>
              <div className={styles.bucketTop}>
                <div><h3>{label}</h3><p>{count} customers</p></div>
                <div className={styles.avatars} aria-hidden="true">
                  {portraits.map((portrait, avatarIndex) => (
                    <span key={portrait} style={{ "--avatar-order": avatarIndex }}>
                      {initials[avatarIndex]}
                      <Image src={`/demo-iphone/agents/${portrait}.jpg`} width={28} height={28} alt=""
                        loading="lazy" onError={(event) => { event.currentTarget.hidden = true }} />
                    </span>
                  ))}
                  <b className={styles.check}>✓</b>
                </div>
              </div>
              <div className={styles.message}>
                <strong><span aria-hidden="true">{icon}</span> {channel}</strong>
                <p>{message}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

const rewards = [
  { icon: "✦", label: "Order", benefit: "+5,000 points", x: 24, y: 24 },
  { icon: "↗", label: "Referral", benefit: "+$10 off", x: 76, y: 24 },
  { icon: "★", label: "Review", benefit: "+$15 off", x: 24, y: 76 },
  { icon: "♛", label: "Gold Tier Unlock", benefit: "+Extra 10% off deals", x: 76, y: 76 },
]

export function RewardsScene() {
  const marker = useId()

  return (
    <div className={styles.rewardsScene} aria-label="A shopper earns rewards from orders, referrals, reviews, and VIP tiers">
      <h2 className={styles.rewardsTitle}>Rewards Program</h2>
      <div className={styles.rewardFlow}>
        <svg className={styles.rewardBranches} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <marker id={marker} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#3b73d3" />
            </marker>
          </defs>
          {rewards.map(({ label, x, y }, index) => {
            const endY = y < 50 ? y + 10 : y - 10
            return (
              <path key={label} d={`M 50 50 Q ${x} 50 ${x} ${endY}`} pathLength="100"
                markerEnd={`url(#${marker})`} style={{ "--order": index }} />
            )
          })}
        </svg>
        <div className={styles.shopper}>
          <Image src="/demo-iphone/portraits/36439572.jpg" alt="" width={160} height={160} />
        </div>
        <ul className={styles.rewardNodes}>
          {rewards.map(({ icon, label, benefit, x, y }, index) => (
            <li key={label} style={{ "--order": index, "--x": `${x}%`, "--y": `${y}%` }}>
              <span className={styles.rewardIcon} aria-hidden="true">{icon}</span>
              <div>
                <strong>{label}</strong>
                <p>{benefit}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
