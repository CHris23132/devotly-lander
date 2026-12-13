// Measure every visible scene before writing styles so overlapping handoffs
// do not force one another to recalculate layout during the same frame.
const scenes = new Set()
let frame = null

export function scheduleJourneyFrame() {
  if (frame !== null) return
  frame = requestAnimationFrame(() => {
    frame = null
    const writes = [...scenes].map((measure) => measure())
    for (const write of writes) write?.()
  })
}

export function registerJourneyScene(element, measure) {
  let inView = false
  let needsPaint = true
  const measureVisibleScene = () => {
    if (!inView && !needsPaint) return
    needsPaint = false
    return measure()
  }
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting
    needsPaint = true
    scheduleJourneyFrame()
  }, { rootMargin: "12% 0px" })

  if (scenes.size === 0) {
    window.addEventListener("scroll", scheduleJourneyFrame, { passive: true })
    window.addEventListener("resize", scheduleJourneyFrame)
  }
  scenes.add(measureVisibleScene)
  observer.observe(element)
  scheduleJourneyFrame()

  return () => {
    observer.disconnect()
    scenes.delete(measureVisibleScene)
    if (scenes.size === 0) {
      window.removeEventListener("scroll", scheduleJourneyFrame)
      window.removeEventListener("resize", scheduleJourneyFrame)
      cancelAnimationFrame(frame)
      frame = null
    }
  }
}
