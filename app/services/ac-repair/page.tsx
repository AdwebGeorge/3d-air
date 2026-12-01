import type { Metadata } from "next";
import ServiceTemplate from "@/components/ServiceTemplate";
import { acRepair } from "@/lib/content";

export const metadata: Metadata = {
  title: "AC Repair in Manvel, TX",
  description: "AC not cooling, blowing warm air or won't turn on? 3-D Air repairs air conditioners in Manvel and nearby. Work guaranteed. Call (281) 858-3333.",
};

export default function Page() {
  return <ServiceTemplate content={acRepair} />;
}
