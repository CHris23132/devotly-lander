import type { Metadata } from "next"
import BookingIntake from "./BookingIntake"

export const metadata: Metadata = {
  title: "Book a Call",
  description: "Tell us about your Shopify store and explore what Devotly could do for your brand.",
  alternates: { canonical: "/book-a-call" },
}

function schedulingUrl(value: string | undefined) {
  if (!value) return null
  try {
    const url = new URL(value)
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null
  } catch {
    return null
  }
}

export default async function BookACallPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string | string[]; interest?: string | string[] }>
}) {
  const { type, interest } = await searchParams
  const designCall = type === "design"
  const bookingUrl = schedulingUrl(process.env.DEVOTLY_BOOKING_URL)
  const url = designCall ? schedulingUrl(process.env.DEVOTLY_DESIGN_BOOKING_URL) ?? bookingUrl : bookingUrl

  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400;1,6..72,500&display=swap" precedence="booking" />
      <BookingIntake designCall={designCall} interest={typeof interest === "string" ? interest : undefined} bookingUrl={url} />
    </>
  )
}
