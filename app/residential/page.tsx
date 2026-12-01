import type { Metadata } from "next";
import SegmentTemplate from "@/components/SegmentTemplate";

export const metadata: Metadata = {
  title: "Residential Heating & Air in Manvel, TX",
  description: "Home AC repair, replacement, maintenance, mini-splits and indoor air quality from 3-D Air in Manvel. Free estimates. Call (281) 858-3333.",
};

export default function Page() {
  return (
    <SegmentTemplate
      name="Residential"
      title="Home heating and air"
      tone="heat"
      lead="Repair, replacement and maintenance for the system your family lives with, from a team your neighbors rate 4.9 stars."
      listTitle="Everything a house needs."
      showServices
      placeholders={["Photo: a finished install at a Manvel home"]}
      review="kevin"
    />
  );
}
