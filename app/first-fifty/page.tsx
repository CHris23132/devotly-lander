import type { Metadata } from "next"
import FirstFiftySpin from "./FirstFiftySpin"

export const metadata: Metadata = {
  title: "First Fifty",
  description:
    "Spin for a free Devotly mobile app for your Shopify store — 3 to 6 months — then book a call to claim the offer.",
  alternates: { canonical: "/first-fifty" },
}

export default function FirstFiftyPage() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400;1,6..72,500&display=swap"
        precedence="booking"
      />
      <link rel="stylesheet" href="https://assets.calendly.com/assets/external/widget.css" />
      <FirstFiftySpin />
    </>
  )
}
