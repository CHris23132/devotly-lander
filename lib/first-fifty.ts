import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { prisma } from "@/lib/prisma"

export const FIRST_FIFTY_TOTAL = 50

export type FirstFiftyClaimInput = {
  name: string
  storeUrl: string
  email: string
  phone: string
  months: number
}

type StoredClaim = FirstFiftyClaimInput & {
  id: string
  createdAt: string
}

const FILE_PATH = path.join(process.cwd(), "data", "first-fifty-claims.json")

function normalizeStoreUrl(value: string) {
  const trimmed = value.trim()
  if (!trimmed) return ""
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  return `https://${trimmed}`
}

export function parseClaimInput(body: unknown): FirstFiftyClaimInput | { error: string } {
  if (!body || typeof body !== "object") return { error: "Enter your claim details." }
  const raw = body as Record<string, unknown>
  const name = String(raw.name ?? "").trim()
  const storeUrl = normalizeStoreUrl(String(raw.storeUrl ?? ""))
  const email = String(raw.email ?? "").trim().toLowerCase()
  const phone = String(raw.phone ?? "").trim()
  const months = Number(raw.months)

  if (name.length < 2) return { error: "Enter your name." }
  if (!storeUrl || !/^https?:\/\/.+\..+/i.test(storeUrl)) return { error: "Enter your store link." }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Enter a valid email." }
  if (phone.replace(/\D/g, "").length < 10) return { error: "Enter a valid phone number." }
  if (![3, 4, 5, 6].includes(months)) return { error: "Spin the wheel before claiming." }

  return { name, storeUrl, email, phone, months }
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

export async function getFirstFiftyStatus() {
  if (await prismaReady()) {
    const claimed = await prisma.firstFiftyClaim.count()
    return { claimed, total: FIRST_FIFTY_TOTAL, remaining: Math.max(0, FIRST_FIFTY_TOTAL - claimed) }
  }
  const claimed = (await readFileClaims()).length
  return { claimed, total: FIRST_FIFTY_TOTAL, remaining: Math.max(0, FIRST_FIFTY_TOTAL - claimed) }
}

export async function createFirstFiftyClaim(input: FirstFiftyClaimInput) {
  if (await prismaReady()) {
    const existing = await prisma.firstFiftyClaim.findUnique({ where: { email: input.email } })
    if (existing) {
      const claimed = await prisma.firstFiftyClaim.count()
      const spot = await prisma.firstFiftyClaim.count({ where: { createdAt: { lte: existing.createdAt } } })
      return { claimed, total: FIRST_FIFTY_TOTAL, spot, alreadyClaimed: true, months: existing.months }
    }
    const claimed = await prisma.firstFiftyClaim.count()
    if (claimed >= FIRST_FIFTY_TOTAL) {
      throw new Error("SOLD_OUT")
    }
    await prisma.firstFiftyClaim.create({ data: input })
    const next = claimed + 1
    return { claimed: next, total: FIRST_FIFTY_TOTAL, spot: next, alreadyClaimed: false, months: input.months }
  }

  const claims = await readFileClaims()
  const existingIndex = claims.findIndex((claim) => claim.email === input.email)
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
    ...input,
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
