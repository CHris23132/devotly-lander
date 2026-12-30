"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import styles from "./Review.module.css"

const API = "https://us-central1-retention-systems.cloudfunctions.net"
const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"])
const VIDEO_TYPES = new Set(["video/mp4", "video/quicktime", "video/webm"])

type ReviewView = {
  storeName: string
  storeLogoUrl: string | null
  productTitle: string
  productImageUrl: string | null
  customerFirstName: string
  rewards: {
    text: { label: string }
    photo: { label: string }
    video: { label: string }
  }
  alreadySubmitted: boolean
}

type Attached = {
  name: string
  storagePath: string
  kind: "image" | "video"
  previewUrl: string
}

async function uploadAttachment(token: string, file: File, contentType: string) {
  try {
    const slot = await fetch(`${API}/reviewMediaUploadUrl`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ t: token, fileName: file.name, contentType, sizeBytes: file.size }),
    })
    const data = await slot.json().catch(() => ({}))
    if (!slot.ok) throw new Error(data.error === "too_large" ? "That file is too large." : "Could not upload that file.")
    const put = await fetch(data.uploadUrl, {
      method: "PUT",
      headers: { "Content-Type": contentType },
      body: file,
    })
    if (!put.ok) throw new Error("The file upload did not finish.")
    return data.storagePath as string
  } catch (err) {
    if (!(err instanceof TypeError)) throw err
    const payload = new FormData()
    payload.set("t", token)
    payload.set("file", file)
    const slot = await fetch("/api/review/upload", { method: "POST", body: payload })
    const data = await slot.json().catch(() => ({}))
    if (!slot.ok || typeof data.storagePath !== "string") {
      throw new Error(data.error === "too_large" ? "That file is too large." : "Could not upload that file.")
    }
    return data.storagePath as string
  }
}

function contentTypeFor(file: File): string {
  if (file.type) return file.type
  const name = file.name.toLowerCase()
  if (name.endsWith(".png")) return "image/png"
  if (name.endsWith(".webp")) return "image/webp"
  if (name.endsWith(".heic")) return "image/heic"
  if (name.endsWith(".heif")) return "image/heif"
  if (name.endsWith(".mov")) return "video/quicktime"
  if (name.endsWith(".webm")) return "video/webm"
  if (name.endsWith(".mp4")) return "video/mp4"
  return "image/jpeg"
}

export default function ReviewPage() {
  const [token, setToken] = useState("")
  const [view, setView] = useState<ReviewView | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [rating, setRating] = useState(0)
  const [title, setTitle] = useState("")
  const [body, setBody] = useState("")
  const [displayName, setDisplayName] = useState("")
  const [consent, setConsent] = useState(false)
  const [files, setFiles] = useState<Attached[]>([])
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState<string | null>(null)
  const filesRef = useRef<Attached[]>([])
  filesRef.current = files

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const nextToken = params.get("t") || ""
    const nextRating = Number(params.get("rating") || 0)
    setToken(nextToken)
    if (nextRating >= 1 && nextRating <= 5) setRating(nextRating)
    if (!nextToken) {
      setError("This review link is missing its token.")
      return
    }
    let cancelled = false
    void fetch(`${API}/reviewRequestResolve?t=${encodeURIComponent(nextToken)}`)
      .then(async (res) => {
        const data = await res.json().catch(() => ({}))
        if (!res.ok) throw new Error(data.error === "expired" ? "This review link has expired." : "This review link is not valid.")
        if (cancelled) return
        setView(data as ReviewView)
        setDisplayName(data.customerFirstName || "")
        if (data.alreadySubmitted) setDone("You already submitted a review for this purchase.")
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Could not open this review.")
      })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    return () => {
      filesRef.current.forEach((file) => URL.revokeObjectURL(file.previewUrl))
    }
  }, [])

  const rewardNotes = useMemo(() => {
    if (!view) return []
    return [
      view.rewards.photo.label ? `Photo review: ${view.rewards.photo.label} after it is published.` : "",
      view.rewards.video.label ? `Video review: ${view.rewards.video.label} after it is published.` : "",
    ].filter(Boolean)
  }, [view])

  async function attach(list: FileList | null) {
    if (!list || !token) return
    setBusy(true)
    setError(null)
    try {
      const next = [...files]
      for (const file of Array.from(list)) {
        const contentType = contentTypeFor(file)
        const video = VIDEO_TYPES.has(contentType)
        if (!video && !IMAGE_TYPES.has(contentType)) throw new Error("Use a photo or an MP4, MOV, or WebM video.")
        if (video && next.filter((item) => item.kind === "video").length >= 2) throw new Error("You can attach up to 2 videos.")
        if (!video && next.filter((item) => item.kind === "image").length >= 5) throw new Error("You can attach up to 5 photos.")
        const storagePath = await uploadAttachment(token, file, contentType)
        next.push({
          name: file.name,
          storagePath,
          kind: video ? "video" : "image",
          previewUrl: URL.createObjectURL(file),
        })
      }
      setFiles(next)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not attach that file."
      setError(message === "Failed to fetch" ? "Could not attach that file." : message)
    } finally {
      setBusy(false)
    }
  }

  function removeFile(storagePath: string) {
    setFiles((current) => {
      const removed = current.find((file) => file.storagePath === storagePath)
      if (removed) URL.revokeObjectURL(removed.previewUrl)
      return current.filter((file) => file.storagePath !== storagePath)
    })
  }

  async function submit() {
    if (!token || !rating) {
      setError("Choose a star rating first.")
      return
    }
    if (!body.trim() && !files.length) {
      setError("Add a written review or a photo or video.")
      return
    }
    if (files.length && !consent) {
      setError("Please allow the store to use your photos and videos.")
      return
    }
    setBusy(true)
    setError(null)
    try {
      const res = await fetch(`${API}/reviewSubmit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          t: token,
          rating,
          title,
          body,
          displayName,
          consent,
          media: files.map((file) => ({ storagePath: file.storagePath })),
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error === "already_submitted" ? "You already submitted this review." : "Could not submit this review.")
      setDone(data.status === "published" ? "Thanks. Your review is published." : "Thanks. Your review was submitted and is waiting for approval.")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit this review.")
    } finally {
      setBusy(false)
    }
  }

  const storeName = view?.storeName || "the store"
  const greeting = view?.customerFirstName ? `${view.customerFirstName}, how was it?` : "How was your purchase?"

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <header className={styles.company}>
          {view?.storeLogoUrl ? (
            <img className={styles.logo} src={view.storeLogoUrl} alt="" />
          ) : (
            <span className={styles.mark} aria-hidden="true">{storeName.slice(0, 1).toUpperCase()}</span>
          )}
          <div>
            <p className={styles.kicker}>Review request</p>
            <p className={styles.store}>{view ? storeName : "Loading your review"}</p>
          </div>
        </header>

        {view ? (
          <section className={styles.product} aria-label="Purchase">
            {view.productImageUrl ? (
              <img className={styles.productImage} src={view.productImageUrl} alt={view.productTitle} />
            ) : (
              <span className={styles.productFallback} aria-hidden="true">{view.productTitle.slice(0, 1)}</span>
            )}
            <div>
              <p className={styles.productKicker}>Your purchase</p>
              <h1>{view.productTitle}</h1>
              <p className={styles.greeting}>{greeting}</p>
            </div>
          </section>
        ) : (
          <h1 className={styles.loadingTitle}>Write a review</h1>
        )}

        {error ? <p className={styles.error}>{error}</p> : null}
        {done ? <p className={styles.done}>{done}</p> : null}

        {view && !done ? (
          <form
            className={styles.form}
            onSubmit={(event) => {
              event.preventDefault()
              void submit()
            }}
          >
            <section className={styles.section}>
              <p className={styles.step}>1. Write your review</p>
              <div className={styles.stars} role="radiogroup" aria-label="Star rating">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={rating === value}
                    aria-label={`${value} out of 5`}
                    onClick={() => setRating(value)}
                    className={value <= rating ? styles.starOn : styles.star}
                  >
                    ★
                  </button>
                ))}
              </div>
              <label>
                Your name
                <input value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder="Your name" />
              </label>
              <label>
                Review title
                <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Review title" />
              </label>
              <label>
                Your review
                <textarea value={body} onChange={(event) => setBody(event.target.value)} placeholder="Tell us what you thought" />
              </label>
            </section>

            <section className={styles.section}>
              <p className={styles.step}>2. Add photos or a video</p>
              <label className={styles.drop}>
                <span>Add attachments</span>
                <small>Photos, or an MP4, MOV, or WebM video. Up to 5 photos and 2 videos.</small>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/heic,image/heif,video/mp4,video/quicktime,video/webm"
                  multiple
                  disabled={busy}
                  onChange={(event) => {
                    void attach(event.target.files)
                    event.target.value = ""
                  }}
                />
              </label>
              {files.length ? (
                <ul className={styles.files}>
                  {files.map((file) => (
                    <li key={file.storagePath}>
                      {file.kind === "image" ? <img src={file.previewUrl} alt="" /> : <video src={file.previewUrl} muted />}
                      <span>{file.kind === "video" ? "Video" : "Photo"}: {file.name}</span>
                      <button type="button" onClick={() => removeFile(file.storagePath)}>Remove</button>
                    </li>
                  ))}
                </ul>
              ) : null}
              {files.length ? (
                <label className={styles.consent}>
                  <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} />
                  <span>I allow {storeName} to use my photos and videos in marketing.</span>
                </label>
              ) : null}
              {rewardNotes.map((note) => (
                <p key={note} className={styles.reward}>{note}</p>
              ))}
            </section>

            <button className={styles.submit} type="submit" disabled={busy}>
              {busy ? "Working…" : "Submit review"}
            </button>
          </form>
        ) : null}
      </div>
    </main>
  )
}
