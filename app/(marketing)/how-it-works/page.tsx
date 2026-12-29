import type { Metadata } from "next"
import Link from "next/link"
import styles from "@/components/lander/redesign/Marketing.module.css"
import buttons from "@/components/lander/redesign/Hero.module.css"

export const metadata: Metadata = {
  title: "How It Works",
  description: "See how Devotly connects a Shopify store, sets up rewards, and turns order history into approved campaigns.",
  alternates: { canonical: "/how-it-works" },
}

const steps = [
  { title: "Start with your Shopify store", body: "Your existing catalog, brand, and checkout become the foundation for your mobile app. Your order history helps surface opportunities to win back customers, convert first orders, and grow order value." },
  { title: "Set your rules and approve the plan", body: "Choose the offers, channels, and limits that fit your store. Review the campaigns your agents propose and approve your app before it goes live." },
  { title: "Give customers reasons to come back", body: "Use points, referrals, VIP tiers, and welcome offers to give shoppers more reasons to return. Your agents use those rewards to make follow-up more relevant." },
]

export default function HowItWorksPage() {
  return (
    <>
      <header className={styles.pageIntro} id="getting-started">
        <p className={styles.eyebrow}>How It Works</p>
        <h1>From your Shopify store to <em>repeat orders</em></h1>
        <p>See how the app, agents, and rewards work together, with your approval at each step.</p>
      </header>
      <ol className={styles.workflow}>
        {steps.map(({ title, body }, index) => (
          <li key={title} className={styles.glassCard}>
            <span className={styles.stepIndex} aria-hidden="true">0{index + 1}</span>
            <div><h2>{title}</h2><p>{body}</p></div>
          </li>
        ))}
      </ol>
      <div className={styles.pageActions}>
        <Link className={buttons.primary} href="/products">Explore products</Link>
        <Link className={buttons.secondary} href="/support">Get help</Link>
      </div>
    </>
  )
}
