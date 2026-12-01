import type { Metadata } from "next";
import SegmentTemplate from "@/components/SegmentTemplate";

export const metadata: Metadata = {
  title: "Industrial HVAC in Manvel, TX",
  description: "Industrial heating and cooling service from 3-D Air in Manvel, TX. Licensed, bonded and insured. Call (281) 858-3333.",
};

export default function Page() {
  return (
    <SegmentTemplate
      name="Industrial"
      title="Industrial heating and air"
      tone="cool"
      lead="Bigger buildings and bigger equipment, handled by the same team. Licensed, bonded and insured."
      listTitle="Built for bigger spaces."
      showServices={false}
      placeholders={[
        "Copy from the owners: the industrial facilities and systems 3-D Air works on",
        "Photo: an industrial job site",
      ]}
      review="donald"
    />
  );
}
