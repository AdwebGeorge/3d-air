import type { Metadata } from "next";
import CityTemplate from "@/components/CityTemplate";
import { manvel } from "@/lib/content";

export const metadata: Metadata = {
  title: "AC Repair in Manvel, TX",
  description: "Local AC repair from 22107 Hwy 6 in Manvel. 4.9 stars from 114 Google reviews, free estimates and financing. Call (281) 858-3333.",
};

export default function Page() {
  return <CityTemplate content={manvel} />;
}
