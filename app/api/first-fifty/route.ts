import { jsonError, jsonOk } from "@/lib/api"
import { createFirstFiftyClaim, getFirstFiftyStatus, parseClaimInput } from "@/lib/first-fifty"

export async function GET() {
  try {
    return jsonOk(await getFirstFiftyStatus())
  } catch (error) {
    console.error(error)
    return jsonError("Could not load spots claimed.", 500)
  }
}

export async function POST(req: Request) {
  try {
    const parsed = parseClaimInput(await req.json())
    if ("error" in parsed) return jsonError(parsed.error, 400)
    return jsonOk(await createFirstFiftyClaim(parsed))
  } catch (error) {
    if (error instanceof Error && error.message === "SOLD_OUT") {
      return jsonError("All 50 spots are claimed.", 409)
    }
    console.error(error)
    return jsonError("Could not save your claim.", 500)
  }
}
