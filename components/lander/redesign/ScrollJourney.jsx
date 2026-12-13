"use client"

import { useEffect, useRef, useState } from "react"
import JourneyVisual from "./JourneyVisuals"
import { benchmarks, chapters, finalCall, outcomes } from "./journeyContent"
import heroStyles from "./Hero.module.css"
import styles from "./Journey.module.css"

function ChapterHeading({ chapter }) {
  return (
    <header className={styles.chapterHeader}>
      <p className={styles.eyebrow}>{chapter.label}</p>
      <h2 id={`${chapter.id}-title`}>{chapter.title} <em>{chapter.accent}</em></h2>
      {chapter.intro && <p className={styles.chapterIntro}>{chapter.intro}</p>}
    </header>
  )
}

function Chapter({ chapter, showHeading }) {
  const section = useRef(null)
  const glow = useRef(null)
  const stage = useRef(null)
  const track = useRef(null)
  const scene = useRef(null)
  const scroll = useRef({ frame: undefined, visible: false, index: 0 })
  const [active, setActive] = useState(0)
  const [motion, setMotion] = useState(false)
  const [stageVisible, setStageVisible] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setMotion(!preference.matches)
    sync()
    preference.addEventListener("change", sync)
    return () => preference.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    if (!motion) return
    const element = section.current
    const glowElement = glow.current
    const activity = scroll.current
    const trackElement = track.current
    const sceneElement = scene.current
    const steps = Array.from(sceneElement.querySelectorAll("[data-journey-step]"))
    const clamp = (value) => Math.max(0, Math.min(1, value))
    const ease = (value) => value * value * (3 - 2 * value)

    function paint() {
      activity.frame = undefined
      const inset = Number.parseFloat(getComputedStyle(sceneElement).top)
      const travel = Math.max(1, trackElement.offsetHeight - sceneElement.offsetHeight)
      const progress = clamp((inset - trackElement.getBoundingClientRect().top) / travel)
      const position = clamp((progress - .08) / .84) * (steps.length - 1)
      const index = Math.round(position)
      const glowOffset = Math.max(-90, Math.min(140, -element.getBoundingClientRect().top * .09))

      for (const [order, step] of steps.entries()) {
        const delta = order - position
        const distance = clamp(Math.abs(delta))
        const upcoming = delta >= 0
        const opacity = 1 - ease(clamp((distance - .14) / (upcoming ? .80 : .41)))
        step.style.setProperty("--step-opacity", opacity.toFixed(3))
        step.style.setProperty("--step-depth", `${Math.round(distance * (upcoming ? -385 : 90))}px`)
        step.style.setProperty("--step-drift", `${Math.round(distance * (upcoming ? 44 : -28))}px`)
      }

      glowElement.style.transform = `translateY(${glowOffset}px)`
      if (activity.index !== index) {
        activity.index = index
        setActive(index)
      }
    }

    function onScroll() {
      if (activity.visible && activity.frame === undefined) activity.frame = requestAnimationFrame(paint)
    }

    const visibility = new IntersectionObserver(([entry]) => {
      activity.visible = entry.isIntersecting
      onScroll()
    })
    visibility.observe(element)
    const stageObserver = new IntersectionObserver(([entry]) => setStageVisible(entry.intersectionRatio >= .35), { threshold: .35 })
    stageObserver.observe(stage.current)
    paint()
    window.addEventListener("resize", onScroll)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      visibility.disconnect()
      stageObserver.disconnect()
      cancelAnimationFrame(activity.frame)
      activity.frame = undefined
      activity.visible = false
      glowElement.style.removeProperty("transform")
      for (const step of steps) {
        step.style.removeProperty("--step-opacity")
        step.style.removeProperty("--step-depth")
        step.style.removeProperty("--step-drift")
      }
      window.removeEventListener("resize", onScroll)
      window.removeEventListener("scroll", onScroll)
    }
  }, [motion])

  const total = chapter.steps.length
  const format = (number) => String(number).padStart(2, "0")

  return (
    <section id={chapter.id} className={styles.chapter} ref={section} aria-labelledby={`${chapter.id}-title`}>
      <div ref={glow} className={styles.chapterGlow} aria-hidden="true" />
      <div className={styles.journeyShell}>
        {showHeading && <ChapterHeading chapter={chapter} />}
        <div id={showHeading ? undefined : "get-started"} className={styles.chapterGrid} ref={track} style={{ "--step-count": total }}>
          <div className={styles.chapterScene} ref={scene}>
            <div className={styles.pin}>
              <div className={styles.stage} ref={stage}>
                {chapter.steps.map(({ title }, index) => (
                  <div key={title} className={styles.layer} data-active={index === active} aria-hidden={index !== active}>
                    <JourneyVisual chapter={chapter} index={index} animate={motion && stageVisible && index === active} />
                  </div>
                ))}
              </div>
              <div className={styles.chapterProgress} role="progressbar" aria-label={`${chapter.label} progress`}
                aria-valuemin={1} aria-valuemax={total} aria-valuenow={active + 1}>
                <span aria-hidden="true">{format(active + 1)} / {format(total)}</span>
                <span className={styles.progressTrack} aria-hidden="true">
                  <span style={{ transform: `scaleX(${(active + 1) / total})` }} />
                </span>
              </div>
            </div>
            <ol className={styles.steps}>
              {chapter.steps.map(({ title, body, metric }, index) => (
                <li key={title} data-journey-step={index} data-active={index === active} aria-current={motion && index === active ? "step" : undefined} aria-hidden={motion && index !== active ? true : undefined}>
                  <div className={styles.stepCopy}>
                    <span className={styles.stepNumber} aria-hidden="true">{format(index + 1)}</span>
                    <h3>{title}</h3>
                    <p>{body}</p>
                    {metric && <p className={styles.metric}>{metric}</p>}
                  </div>
                  <div className={styles.inlineVisual}>
                    <JourneyVisual chapter={chapter} index={index} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

function JourneyIntro({ chapter }) {
  const intro = useRef(null)
  const handoff = useRef(null)
  const pendingFrame = useRef(null)

  useEffect(() => {
    const element = intro.current
    const viewport = handoff.current
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const clamp = (value) => Math.max(0, Math.min(1, value))

    function paint() {
      pendingFrame.current = null
      if (preference.matches) return
      const height = viewport.offsetHeight
      const entry = height * .67
      const top = element.getBoundingClientRect().top
      const progress = clamp((entry - top) / (entry + element.offsetHeight - height))
      const ease = (value) => value * value * (3 - 2 * value)
      viewport.style.setProperty("--bloom-progress", progress.toFixed(3))
      viewport.style.setProperty("--headline-approach", ease(clamp((progress - .03) / .69)).toFixed(3))
      viewport.style.setProperty("--phone-approach", ease(clamp((progress - .13) / .7)).toFixed(3))
      viewport.style.setProperty("--outcome-approach", ease(clamp((progress - .37) / .53)).toFixed(3))
    }

    function schedule() {
      if (!preference.matches && pendingFrame.current === null) pendingFrame.current = requestAnimationFrame(paint)
    }

    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    preference.addEventListener("change", schedule)
    paint()
    return () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      preference.removeEventListener("change", schedule)
      cancelAnimationFrame(pendingFrame.current)
      pendingFrame.current = null
    }
  }, [])

  return (
    <section id="pillars" className={styles.journeyIntro} ref={intro} aria-labelledby={`${chapter.id}-title`}>
      <span id="how-it-works" className={styles.journeyAnchor} aria-hidden="true" />
      <div className={styles.handoffViewport} ref={handoff}>
        <div className={styles.frostBloom} aria-hidden="true" />
        <div className={`${styles.journeyShell} ${styles.handoffContent}`}>
          <div className={styles.handoffHeadline}><ChapterHeading chapter={chapter} /></div>
          <div className={styles.handoffPhone} aria-hidden="true">
            <JourneyVisual chapter={chapter} index={0} />
          </div>
          <div className={styles.outcomeBand} aria-label="What Devotly helps you achieve">
            <ul>{outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function ScrollJourney() {
  return (
    <div className={styles.journey}>
      <JourneyIntro chapter={chapters[0]} />

      {chapters.map((chapter, index) => <Chapter key={chapter.id} chapter={chapter} showHeading={index > 0} />)}

      <aside className={styles.benchmarks} aria-label="Mobile commerce benchmarks">
        <div className={styles.journeyShell}>
          <ul>{benchmarks.claims.map((claim) => <li key={claim}>{claim}</li>)}</ul>
          <p>{benchmarks.note}</p>
        </div>
      </aside>

      <section className={styles.finalCall} aria-labelledby="journey-final-title">
        <h2 id="journey-final-title">{finalCall.title} <em>{finalCall.accent}</em></h2>
        <div className={styles.finalActions}>
          <a className={heroStyles.primary} href="#get-started">{finalCall.primary} <span aria-hidden="true">↗</span></a>
          <a className={heroStyles.secondary} href="#how-it-works">{finalCall.secondary}</a>
        </div>
      </section>
    </div>
  )
}
