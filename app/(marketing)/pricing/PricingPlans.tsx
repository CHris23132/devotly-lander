"use client"

import Link from "next/link"
import { useState } from "react"
import buttonStyles from "@/components/lander/redesign/Hero.module.css"
import { agents, plans, pricingCopy, pricingProducts, type Agent } from "./pricingContent"
import styles from "./Pricing.module.css"

const number = new Intl.NumberFormat("en-US")

function Preview({ id, activeAgents = [] }: { id: keyof typeof pricingProducts; activeAgents?: readonly Agent[] }) {
  return (
    <div className={styles.preview} data-preview={id} aria-hidden="true">
      {id === "rewards" && <><strong>1,240</strong><span>points</span></>}
      {id === "workforce" && (
        <>
          <span className={styles.agentGlyph}>✦</span>
          <span className={styles.agentDots}>
            {agents.map((agent) => <i key={agent} data-lit={activeAgents.includes(agent)} />)}
          </span>
        </>
      )}
      {id === "app" && <span className={styles.phoneGlyph}><i /><i /></span>}
    </div>
  )
}

export default function PricingPlans() {
  const [billing, setBilling] = useState<"annual" | "monthly">("annual")
  const [selectedAgent, setSelectedAgent] = useState<Agent>(agents[0])

  return (
    <div className={styles.pricing}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>Pricing</p>
        <h1>{pricingCopy.title} <em>{pricingCopy.accent}</em></h1>
        <p>{pricingCopy.introduction}</p>
      </header>

      <fieldset className={styles.billing}>
        <legend className="sr-only">Billing period</legend>
        <label>
          <input type="radio" name="billing-period" value="monthly" checked={billing === "monthly"} onChange={() => setBilling("monthly")} />
          <span>Monthly</span>
        </label>
        <label>
          <input type="radio" name="billing-period" value="annual" checked={billing === "annual"} onChange={() => setBilling("annual")} />
          <span>Annual <small>{pricingCopy.annualSavings}</small></span>
        </label>
      </fieldset>

      <div className={styles.planGrid}>
        {plans.map((plan) => {
          const annual = billing === "annual"
          const price = annual ? plan.annualMonthly : plan.monthly
          return (
            <article key={plan.name} className={styles.plan} data-featured={plan.featured || undefined} aria-labelledby={`plan-${plan.name.toLowerCase()}`}>
              <header className={styles.planHeader}>
                <div>
                  <h2 id={`plan-${plan.name.toLowerCase()}`}>{plan.name}</h2>
                  {plan.featured && <span className={styles.featured}>{pricingCopy.featured}</span>}
                </div>
                <p className={styles.price} aria-live="polite">${number.format(price)}<span>/mo</span></p>
                <p className={styles.billingCopy}>{plan.annualTotal
                  ? annual ? `$${number.format(plan.annualTotal)} billed annually` : "Billed monthly"
                  : pricingCopy.freeTerms}</p>
                <p className={styles.orders}>Up to {number.format(plan.orders)} orders/mo</p>
              </header>

              <ul className={styles.access} aria-label={`Products in ${plan.name}`}>
                <li className={styles.productRow}>
                  <Preview id="rewards" />
                  <div>
                    <h3>{pricingProducts.rewards.name}</h3>
                    <p>{pricingProducts.rewards.description}</p>
                  </div>
                </li>
                <li className={styles.productRow} data-locked={plan.workforce.kind === "locked" || undefined}>
                  <Preview id="workforce" activeAgents={plan.workforce.kind === "all" ? agents : plan.workforce.kind === "pick" ? [selectedAgent] : []} />
                  <div>
                    <h3>{pricingProducts.workforce.name}</h3>
                    {plan.workforce.kind === "locked" ? (
                      <>
                        <p>{pricingCopy.locked}</p>
                        <ul className={styles.agents} aria-label="Agents available on Growth and up">
                          {agents.map((agent) => <li key={agent}>{agent}</li>)}
                        </ul>
                      </>
                    ) : (
                      <>
                        {plan.workforce.kind === "pick" ? (
                          <fieldset className={styles.pickAgent}>
                            <legend>{plan.workforce.label}</legend>
                            {agents.map((agent) => (
                              <label key={agent}>
                                <input type="radio" name="growth-agent" checked={selectedAgent === agent} onChange={() => setSelectedAgent(agent)} />
                                <span>{agent}</span>
                              </label>
                            ))}
                          </fieldset>
                        ) : (
                          <>
                            <p className={styles.accessLabel}>{plan.workforce.label}</p>
                            <ul className={styles.agents} data-all>
                              {agents.map((agent) => <li key={agent}>{agent}</li>)}
                            </ul>
                          </>
                        )}
                        <p className={styles.limits}>
                          {plan.workforce.limits}
                          {plan.workforce.channels && <span>{plan.workforce.channels}</span>}
                        </p>
                      </>
                    )}
                  </div>
                </li>
                <li className={styles.productRow} data-locked={plan.app.kind === "locked" || undefined}>
                  <Preview id="app" />
                  <div>
                    <h3>{pricingProducts.app.name}
                      {plan.app.kind === "included" && <span className={styles.appLevel}> {plan.app.level}</span>}
                    </h3>
                    <p>{plan.app.kind === "included" ? plan.app.description : pricingCopy.locked}</p>
                  </div>
                </li>
              </ul>

              <p className={styles.support}>{plan.support}</p>
              <Link href={pricingCopy.setupHref} className={plan.featured ? buttonStyles.primary : buttonStyles.secondary}>{plan.cta}</Link>
            </article>
          )
        })}
      </div>
      <p className={styles.setupNote}>{pricingCopy.setupNote}</p>
      <section className={styles.custom} aria-labelledby="plan-custom">
        <div>
          <h2 id="plan-custom">{pricingCopy.custom.name}</h2>
          <p>{number.format(pricingCopy.custom.orders)}+ orders/mo</p>
        </div>
        <p>{pricingCopy.custom.body}</p>
        <Link href={pricingCopy.custom.href}>{pricingCopy.custom.cta} <span aria-hidden="true">→</span></Link>
      </section>
    </div>
  )
}
