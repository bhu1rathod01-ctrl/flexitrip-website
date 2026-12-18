import type { Metadata } from "next"
import { destinations } from "@/lib/data/destinations"
import { sceneVideos } from "@/lib/data/videos"
import { RegionListing } from "@/components/destination/region-listing"

export const metadata: Metadata = {
  title: "National Trips — Explore India",
  description: "Explore India's beautiful destinations with FLEXI TRIP: mountains, beaches, deserts, backwaters and heritage cities.",
  alternates: { canonical: "/national" },
}

export default function NationalPage() {
  const list = destinations.filter((d) => d.region === "india")
  return (
    <RegionListing
      kicker="National Trips"
      title="Incredible India"
      intro="Explore India's beautiful destinations — from Himalayan passes to tropical islands."
      list={list}
      clip={sceneVideos.national}
      switchTo={{ href: "/international", label: "Switch to International" }}
    />
  )
}
