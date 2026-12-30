import { NextResponse } from "next/server"

const API = "https://us-central1-retention-systems.cloudfunctions.net"
const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"])
const VIDEO_TYPES = new Set(["video/mp4", "video/quicktime", "video/webm"])

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null)
  const token = typeof form?.get("t") === "string" ? String(form.get("t")) : ""
  const file = form?.get("file")
  if (!token || !(file instanceof File)) {
    return NextResponse.json({ error: "validation" }, { status: 400 })
  }

  const contentType = file.type || "application/octet-stream"
  if (!IMAGE_TYPES.has(contentType) && !VIDEO_TYPES.has(contentType)) {
    return NextResponse.json({ error: "bad_type" }, { status: 415 })
  }

  const slot = await fetch(`${API}/reviewMediaUploadUrl`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://www.devotly.app" },
    body: JSON.stringify({
      t: token,
      fileName: file.name,
      contentType,
      sizeBytes: file.size,
    }),
  })
  const data = await slot.json().catch(() => ({}))
  if (!slot.ok || typeof data.uploadUrl !== "string" || typeof data.storagePath !== "string") {
    return NextResponse.json({ error: data.error || "upload_failed" }, { status: slot.status || 502 })
  }

  const put = await fetch(data.uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": contentType },
    body: Buffer.from(await file.arrayBuffer()),
  })
  if (!put.ok) return NextResponse.json({ error: "upload_failed" }, { status: 502 })

  return NextResponse.json({ storagePath: data.storagePath })
}
