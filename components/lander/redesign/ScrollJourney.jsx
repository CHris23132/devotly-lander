"use client"

import { Fragment, useEffect, useRef, useState } from "react"
import JourneyVisual, { PlatformMarks } from "./JourneyVisuals"
import { registerJourneyScene, scheduleJourneyFrame } from "./journeyScroll"
import { appIntroStats, chapters } from "./journeyContent"
import JourneyEnd from "./JourneyEnd"
import heroStyles from "./Hero.module.css"
import styles from "./Journey.module.css"

const clamp = (value) => Math.max(0, Math.min(1, value))
const ease = (value) => value * value * (3 - 2 * value)

function readChapterEntry(track, scene) {
  const distance = track.getBoundingClientRect().top - Number.parseFloat(getComputedStyle(scene).top)
  const height = window.innerHeight
  return { distance, arrival: ease(clamp((.55 - distance / height) / .54)) }
}

function ChapterHeading({ chapter }) {
  return (
    <header className={styles.chapterHeader}>
      <p className={styles.eyebrow}>{chapter.label}</p>
      <h2 id={`${chapter.id}-title`}>
        {chapter.title}
        {chapter.accent ? <> <em>{chapter.accent}</em></> : null}
      </h2>
      {chapter.intro && <p className={styles.chapterIntro}>{chapter.intro}</p>}
      {chapter.platforms && <PlatformMarks />}
    </header>
  )
}

function Chapter({ chapter, isFirst, hasNext }) {
  const section = useRef(null)
  const glow = useRef(null)
  const stage = useRef(null)
  const track = useRef(null)
  const scene = useRef(null)
  const tail = useRef(null)
  const activeIndex = useRef(0)
  const [active, setActive] = useState(0)
  const [motion, setMotion] = useState(false)
  const [stageVisible, setStageVisible] = useState(false)
  const [wideAgent, setWideAgent] = useState(false)

  useEffect(() => {
    if (chapter.id !== "goals") return
    const width = window.matchMedia("(min-width: 761px)")
    const sync = () => setWideAgent(width.matches)
    sync()
    width.addEventListener("change", sync)
    return () => width.removeEventListener("change", sync)
  }, [chapter.id])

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
    const trackElement = track.current
    const sceneElement = scene.current
    const tailElement = tail.current
    const nextHandoff = hasNext ? element.nextElementSibling : null
    const steps = Array.from(sceneElement.querySelectorAll("[data-journey-step]"))
    const visualLayers = Array.from(stage.current.children)

    function measure() {
      const { distance: entryDistance, arrival } = readChapterEntry(trackElement, sceneElement)
      const travel = Math.max(1, trackElement.offsetHeight - sceneElement.offsetHeight - (tailElement?.offsetHeight ?? 0))
      const progress = clamp(-entryDistance / travel)
      const position = clamp((progress - .045) / .91) * (steps.length - 1)
      const index = Math.round(position + (position >= activeIndex.current ? -.045 : .045))
      const glowOffset = Math.max(-90, Math.min(140, -element.getBoundingClientRect().top * .09))
      const exit = nextHandoff ? ease(clamp((.60 - nextHandoff.getBoundingClientRect().top / window.innerHeight) / .56)) : 0

      return () => {
        sceneElement.style.setProperty("--chapter-arrival", arrival.toFixed(3))
        sceneElement.style.setProperty("--chapter-entry-lift", `${(Math.max(0, entryDistance) * -.52).toFixed(2)}px`)
        sceneElement.style.setProperty("--chapter-progress", ((position + 1) / steps.length).toFixed(3))

        for (const [order, step] of steps.entries()) {
          const delta = order - position
          const distance = clamp(Math.abs(delta))
          const upcoming = delta >= 0
          const opacity = 1 - ease(clamp((distance - .14) / (upcoming ? .80 : .41)))
          if (wideAgent) {
            const sequenceOpacity = ease(clamp(1 - delta / .78))
            step.style.setProperty("--sequence-opacity", sequenceOpacity.toFixed(3))
            step.style.setProperty("--sequence-depth", `${((1 - sequenceOpacity) * -240).toFixed(2)}px`)
            step.style.setProperty("--connector-opacity", ease(clamp((position - order - .3) / .52)).toFixed(3))
          }
          step.style.setProperty("--step-opacity", opacity.toFixed(3))
          step.style.setProperty("--step-depth", `${(distance * (upcoming ? -385 : 90)).toFixed(2)}px`)
          step.style.setProperty("--step-drift", `${(distance * (upcoming ? 44 : -28)).toFixed(2)}px`)
          const visual = visualLayers[order]
          const visualOpacity = 1 - ease(clamp((distance - .12) / (upcoming ? .79 : .56)))
          visual.style.setProperty("--visual-opacity", visualOpacity.toFixed(3))
          visual.style.setProperty("--visual-depth", `${(distance * (upcoming ? -245 : 55)).toFixed(2)}px`)
        }

        glowElement.style.transform = `translateY(${glowOffset}px)`
        sceneElement.style.setProperty("--chapter-exit", exit.toFixed(3))
        if (activeIndex.current !== index) {
          activeIndex.current = index
          setActive(index)
        }
      }
    }

    const unregister = registerJourneyScene(element, measure)
    const stageObserver = new IntersectionObserver(([entry]) => setStageVisible(entry.intersectionRatio >= .35), { threshold: .35 })
    stageObserver.observe(stage.current)
    return () => {
      unregister()
      stageObserver.disconnect()
      glowElement.style.removeProperty("transform")
      for (const property of ["--chapter-exit", "--chapter-arrival", "--chapter-entry-lift", "--chapter-progress"]) {
        sceneElement.style.removeProperty(property)
      }
      for (const visual of visualLayers) {
        visual.style.removeProperty("--visual-opacity")
        visual.style.removeProperty("--visual-depth")
      }
      for (const step of steps) {
        step.style.removeProperty("--step-opacity")
        step.style.removeProperty("--step-depth")
        step.style.removeProperty("--step-drift")
        step.style.removeProperty("--sequence-opacity")
        step.style.removeProperty("--sequence-depth")
        step.style.removeProperty("--connector-opacity")
      }
    }
  }, [hasNext, motion, wideAgent])

  const total = chapter.steps.length
  const format = (number) => String(number).padStart(2, "0")

  return (
    <section id={chapter.id} className={styles.chapter} ref={section} aria-labelledby={`${chapter.id}-title`}>
      <div ref={glow} className={styles.chapterGlow} data-number={chapter.label.slice(0, 2)} aria-hidden="true" />
      <div className={styles.journeyShell}>
        <div id={isFirst ? "get-started" : undefined} className={styles.chapterGrid} ref={track} style={{ "--step-count": total }}>
          <div className={styles.chapterScene} ref={scene} data-chapter-pin>
            <div className={styles.chapterSceneContent}>
              <div className={styles.pin}>
                <div className={styles.stage} ref={stage}>
                  {chapter.steps.map(({ title }, index) => (
                    <div key={title} className={styles.layer} data-active={index === active} aria-hidden={index !== active}>
                      <JourneyVisual chapter={chapter} index={index} animate={motion && stageVisible && index === active} wide={chapter.id === "goals"} />
                    </div>
                  ))}
                </div>
                <div className={styles.chapterProgress} role="progressbar" aria-label={`${chapter.label} progress`}
                  aria-valuemin={1} aria-valuemax={total} aria-valuenow={active + 1}>
                  <span aria-hidden="true">{format(active + 1)} / {format(total)}</span>
                  <span className={styles.progressTrack} aria-hidden="true">
                    <span style={{ "--initial-progress": (active + 1) / total }} />
                  </span>
                </div>
              </div>
              <ol className={styles.steps}>
                {chapter.steps.map(({ title, body, metric, eyebrow, cta }, index) => (
                  <li key={title} data-journey-step={index} data-active={index === active} data-kind={chapter.steps[index].visual?.kind} aria-current={motion && index === active ? "step" : undefined} aria-hidden={motion && (wideAgent ? index > active : index !== active) ? true : undefined}>
                    <div className={styles.stepCopy}>
                      {eyebrow ? <p className={styles.stepEyebrow}>{eyebrow}</p> : <span className={styles.stepNumber} aria-hidden="true">{format(index + 1)}</span>}
                      <h3>{title}</h3>
                      {metric && <p className={styles.metric}>{metric}</p>}
                      <p>{body}</p>
                      {cta && (
                        <div className={styles.stepCta}>
                          <a className={heroStyles.primary} href={cta.href}>{cta.label} <span aria-hidden="true">↗</span></a>
                          <p className={styles.stepCtaNote}>{cta.note}</p>
                        </div>
                      )}
                    </div>
                    {chapter.id === "goals" && index < total - 1 && (
                      <span className={styles.agentStepArrow} aria-hidden="true">→</span>
                    )}
                    <div className={styles.inlineVisual}>
                      <JourneyVisual chapter={chapter} index={index} />
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          {hasNext && <div className={styles.chapterTail} ref={tail} aria-hidden="true" />}
        </div>
      </div>
    </section>
  )
}

function RewardsStack({ chapter }) {
  const section = useRef(null)
  const track = useRef(null)
  const [seen, setSeen] = useState(() => new Set())

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const element = section.current
    const stack = track.current
    const cards = [...stack.children]
    const observer = new IntersectionObserver((entries) => {
      if (preference.matches) return
      const entering = entries.filter((entry) => entry.isIntersecting)
      if (!entering.length) return
      setSeen((prior) => new Set([...prior, ...entering.map(({ target }) => cards.indexOf(target))]))
      for (const { target } of entering) observer.unobserve(target)
    }, { threshold: .64 })
    cards.forEach((card) => observer.observe(card))

    const unregister = registerJourneyScene(element, () => {
      if (preference.matches) return
      const { arrival } = readChapterEntry(stack, cards[0])
      const ghostOffset = Math.max(-90, Math.min(140, -element.getBoundingClientRect().top * .09))
      return () => {
        stack.style.setProperty("--stack-arrival", arrival.toFixed(3))
        element.style.setProperty("--stack-ghost-offset", `${ghostOffset}px`)
      }
    })

    return () => {
      observer.disconnect()
      unregister()
    }
  }, [])

  return (
    <section id={chapter.id} className={styles.chapter} aria-labelledby={`${chapter.id}-title`} ref={section}>
      <div className={styles.chapterGlow} data-number={chapter.label.slice(0, 2)} aria-hidden="true" />
      <div className={styles.journeyShell}>
        <ol className={`${styles.chapterGrid} ${styles.rewardsStack}`} ref={track}>
          {chapter.steps.map(({ title, body }, index) => (
            <li className={styles.stackCard} key={title} style={{ "--order": index }}>
              <div className={styles.stackContent}>
                <div className={styles.stepCopy}>
                  <span className={styles.stepNumber} aria-hidden="true">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
                <div className={styles.stackVisual}>
                  <JourneyVisual chapter={chapter} index={index} animate={seen.has(index)} />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function ChapterHandoff({ chapter, isFirst }) {
  const intro = useRef(null)
  const handoff = useRef(null)

  useEffect(() => {
    const element = intro.current
    const viewport = handoff.current
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const nextChapter = element.nextElementSibling
    const nextTrack = nextChapter.querySelector(`.${styles.chapterGrid}`)
    const nextScene = nextTrack.firstElementChild

    function measure() {
      if (preference.matches) return
      const height = viewport.offsetHeight
      const entry = height * .67
      const top = element.getBoundingClientRect().top
      const span = nextChapter.getBoundingClientRect().top - top
      const progress = clamp((entry - top) / Math.max(1, entry + span - height))
      const { arrival } = readChapterEntry(nextTrack, nextScene)
      return () => {
        viewport.style.setProperty("--title-departure", arrival.toFixed(3))
        viewport.style.setProperty("--bloom-progress", progress.toFixed(3))
        viewport.style.setProperty("--handoff-cover", ease(clamp(progress / .59)).toFixed(3))
        viewport.style.setProperty("--handoff-lift", `${(Math.max(0, top) * -.72).toFixed(2)}px`)
        viewport.style.setProperty("--headline-approach", ease(clamp((progress - (isFirst ? .03 : .23)) / (isFirst ? .69 : .58))).toFixed(3))
        viewport.style.setProperty("--visual-approach", ease(clamp((progress - (isFirst ? .13 : .31)) / (isFirst ? .7 : .56))).toFixed(3))
        viewport.style.setProperty("--outcome-approach", ease(clamp((progress - .37) / .53)).toFixed(3))
        viewport.style.setProperty("--stat-approach", ease(clamp((progress - .37) / .53)).toFixed(3))
      }
    }

    const unregister = registerJourneyScene(element, measure)
    preference.addEventListener("change", scheduleJourneyFrame)
    return () => {
      unregister()
      preference.removeEventListener("change", scheduleJourneyFrame)
    }
  }, [isFirst])

  return (
    <div id={isFirst ? "pillars" : undefined} className={styles.journeyIntro} ref={intro} data-handoff={chapter.id}>
      {isFirst && <span id="how-it-works" className={styles.journeyAnchor} aria-hidden="true" />}
      <div className={styles.handoffViewport} ref={handoff}>
        <div className={styles.frostBloom} aria-hidden="true" />
        <div className={`${styles.journeyShell} ${styles.handoffContent}`}>
          <div className={styles.handoffHeadline}><ChapterHeading chapter={chapter} /></div>
          <div className={styles.handoffVisual} aria-hidden="true">
            <JourneyVisual chapter={chapter} index={0} intro={Boolean(chapter.introVisual)} />
          </div>
          {isFirst && (
            <div className={styles.statStrip} aria-label={appIntroStats.title}>
              <p className={styles.statStripTitle}>{appIntroStats.title}</p>
              <ul>
                {appIntroStats.stats.map((stat) => (
                  <li key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ScrollJourney() {
  return (
    <div className={styles.journey}>
      {chapters.map((chapter, index) => (
        <Fragment key={chapter.id}>
          <ChapterHandoff chapter={chapter} isFirst={index === 0} />
          {chapter.id === "rewards"
            ? <RewardsStack chapter={chapter} />
            : <Chapter chapter={chapter} isFirst={index === 0} hasNext />}
        </Fragment>
      ))}

      <JourneyEnd />
    </div>
  )
}
