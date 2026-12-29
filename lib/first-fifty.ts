import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { prisma } from "@/lib/prisma"

export const FIRST_FIFTY_TOTAL = 50

export type FirstFiftyClaimInput = {
  months: number
  calendlyEventUri: string
  calendlyInviteeUri: string
  name?: string | null
  storeUrl?: string | null
  email?: string | null
  phone?: string | null
}

type StoredClaim = FirstFiftyClaimInput & {
  id: string
  createdAt: string
}

const FILE_PATH = path.join(process.cwd(), "data", "first-fifty-claims.json")
const CALENDLY_URI = /^https:\/\/api\.calendly\.com\/(?:api\/v2\/)?scheduled_events\/[A-Za-z0-9]+(?:\/invitees\/[A-Za-z0-9]+)?$/

function calendlyUri(value: unknown) {
  const uri = String(value ?? "").trim()
  return CALENDLY_URI.test(uri) ? uri : ""
}

export function parseClaimInput(body: unknown): FirstFiftyClaimInput | { error: string } {
  if (!body || typeof body !== "object") return { error: "Book a call to claim this offer." }
  const raw = body as Record<string, unknown>
  const months = Number(raw.months)
  const calendlyEventUri = calendlyUri(raw.calendlyEventUri)
  const calendlyInviteeUri = calendlyUri(raw.calendlyInviteeUri)

  if (![3, 4, 5, 6].includes(months)) return { error: "Spin the wheel before claiming." }
  if (!calendlyEventUri || !calendlyInviteeUri.includes("/invitees/")) {
    return { error: "Book a call to claim this offer." }
  }

  return { months, calendlyEventUri, calendlyInviteeUri }
}

async function readFileClaims(): Promise<StoredClaim[]> {
  try {
    const raw = await readFile(FILE_PATH, "utf8")
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

async function writeFileClaims(claims: StoredClaim[]) {
  await mkdir(path.dirname(FILE_PATH), { recursive: true })
  await writeFile(FILE_PATH, JSON.stringify(claims, null, 2))
}

async function prismaReady() {
  if (!process.env.DATABASE_URL) return false
  try {
    await prisma.firstFiftyClaim.count()
    return true
  } catch {
    return false
  }
}

function answerFor(questions: Array<{ question?: string; answer?: string }> | undefined, pattern: RegExp) {
  const match = questions?.find((item) => pattern.test(item.question ?? ""))
  return match?.answer?.trim() || null
}

async function loadCalendlyInvitee(inviteeUri: string) {
  const token = process.env.CALENDLY_API_TOKEN
  if (!token) return null
  const res = await fetch(inviteeUri, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  })
  if (!res.ok) return null
  const data = await res.json()
  const resource = data?.resource
  if (!resource) return null
  const questions = Array.isArray(resource.questions_and_answers) ? resource.questions_and_answers : []
  return {
    name: String(resource.name ?? "").trim() || null,
    email: String(resource.email ?? "").trim().toLowerCase() || null,
    phone: String(resource.text_reminder_number ?? "").trim() || answerFor(questions, /phone/i),
    storeUrl: answerFor(questions, /store|shop|website|url/i),
  }
}

export async function getFirstFiftyStatus() {
  if (await prismaReady()) {
    const claimed = await prisma.firstFiftyClaim.count()
    return { claimed, total: FIRST_FIFTY_TOTAL, remaining: Math.max(0, FIRST_FIFTY_TOTAL - claimed) }
  }
  const claimed = (await readFileClaims()).length
  return { claimed, total: FIRST_FIFTY_TOTAL, remaining: Math.max(0, FIRST_FIFTY_TOTAL - claimed) }
}

export async function createFirstFiftyClaim(input: FirstFiftyClaimInput) {
  const invitee = await loadCalendlyInvitee(input.calendlyInviteeUri)
  const record = {
    months: input.months,
    calendlyEventUri: input.calendlyEventUri,
    calendlyInviteeUri: input.calendlyInviteeUri,
    name: invitee?.name ?? null,
    email: invitee?.email ?? null,
    phone: invitee?.phone ?? null,
    storeUrl: invitee?.storeUrl ?? null,
  }

  if (await prismaReady()) {
    const existing = await prisma.firstFiftyClaim.findUnique({
      where: { calendlyInviteeUri: input.calendlyInviteeUri },
    })
    if (existing) {
      const claimed = await prisma.firstFiftyClaim.count()
      const spot = await prisma.firstFiftyClaim.count({ where: { createdAt: { lte: existing.createdAt } } })
      return { claimed, total: FIRST_FIFTY_TOTAL, spot, alreadyClaimed: true, months: existing.months }
    }
    if (record.email) {
      const byEmail = await prisma.firstFiftyClaim.findUnique({ where: { email: record.email } })
      if (byEmail) {
        const claimed = await prisma.firstFiftyClaim.count()
        const spot = await prisma.firstFiftyClaim.count({ where: { createdAt: { lte: byEmail.createdAt } } })
        return { claimed, total: FIRST_FIFTY_TOTAL, spot, alreadyClaimed: true, months: byEmail.months }
      }
    }
    const claimed = await prisma.firstFiftyClaim.count()
    if (claimed >= FIRST_FIFTY_TOTAL) throw new Error("SOLD_OUT")
    await prisma.firstFiftyClaim.create({ data: record })
    const next = claimed + 1
    return { claimed: next, total: FIRST_FIFTY_TOTAL, spot: next, alreadyClaimed: false, months: input.months }
  }

  const claims = await readFileClaims()
  const existingIndex = claims.findIndex((claim) => claim.calendlyInviteeUri === input.calendlyInviteeUri)
  if (existingIndex >= 0) {
    return {
      claimed: claims.length,
      total: FIRST_FIFTY_TOTAL,
      spot: existingIndex + 1,
      alreadyClaimed: true,
      months: claims[existingIndex].months,
    }
  }
  if (claims.length >= FIRST_FIFTY_TOTAL) throw new Error("SOLD_OUT")
  claims.push({
    ...record,
    id: `ff_${Date.now()}`,
    createdAt: new Date().toISOString(),
  })
  await writeFileClaims(claims)
  return {
    claimed: claims.length,
    total: FIRST_FIFTY_TOTAL,
    spot: claims.length,
    alreadyClaimed: false,
    months: input.months,
  }
}
