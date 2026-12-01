import type { Metadata } from "next";
import SegmentTemplate from "@/components/SegmentTemplate";

export const metadata: Metadata = {
  title: "Commercial HVAC in Manvel, TX",
  description: "Commercial heating and cooling service from 3-D Air in Manvel, TX. Licensed, bonded and insured. Call (281) 858-3333.",
};

export default function Page() {
  return (
    <SegmentTemplate
      name="Commercial"
      title="Commercial heating and air"
      tone="cool"
      lead="3-D Air works on commercial systems as well as homes. Licensed, bonded and insured, with free estimates."
      listTitle="Keeping a business comfortable."
      showServices={false}
      placeholders={[
        "Copy from the owners: the kinds of commercial buildings and equipment 3-D Air works on",
        "Photo: a commercial job (rooftop unit or storefront)",
      ]}
      review="trish"
    />
  );
}
