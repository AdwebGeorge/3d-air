import Confirm from "@/components/Confirm";
import type { CityContent } from "@/components/CityTemplate";
import type { ServiceContent } from "@/components/ServiceTemplate";
import { site } from "@/lib/site";

const Phone = () => (
  <a href={site.phoneHref} className="font-semibold text-ember underline underline-offset-4">
    {site.phone}
  </a>
);

/**
 * AC Repair: the first service page and the pattern for the rest.
 * Copy is a draft for the owners to review. Unknowns carry a CONFIRM tag instead of a guess.
 */
export const acRepair: ServiceContent = {
  name: "AC repair",
  eyebrow: "AC repair · Manvel, TX and nearby",
  title: "AC repair",
  lead: (
    <>
      When the air conditioner quits in a Texas summer, you need someone who picks up the phone. 3-D Air repairs home and business AC systems from our shop on Hwy 6, and the work is
      guaranteed.
    </>
  ),
  symptomsTitle: "Three ways an AC tells you it's in trouble.",
  symptoms: [
    {
      name: "Not cooling",
      detail: "Air is moving but the house won't cool down. Usual suspects are low refrigerant, a dirty coil or a compressor that is struggling.",
    },
    {
      name: "Blowing warm air",
      detail: "Warm air from the vents usually means the outdoor unit isn't running, the thermostat is set wrong or there is a refrigerant problem.",
    },
    {
      name: "Won't turn on",
      detail: "Often electrical: a tripped breaker, a failed capacitor or a safety switch set off by a clogged drain line.",
    },
  ],
  symptomsNote: (
    <>
      Something else going on? Call <Phone /> and describe it.
    </>
  ),
  stepsTitle: "Three steps, no surprises.",
  steps: [
    {
      title: "Call or text",
      body: (
        <>
          Tell us what the system is doing. Kylie in dispatch gets you on the schedule.
          <Confirm item="responseTime" />
        </>
      ),
    },
    {
      title: "We find the problem",
      body: (
        <>
          Your technician checks the system, shows you what failed and gives you the price before any work starts.
          <Confirm item="diagnosticFee" />
        </>
      ),
    },
    {
      title: "Fixed and guaranteed",
      body: (
        <>
          You approve it, we repair it. The work is guaranteed and under warranty.
          <Confirm item="warranty" />
        </>
      ),
    },
  ],
  review: "shannon",
  faqs: [
    {
      q: "How fast can you get here?",
      a: (
        <>
          Call <Phone /> and we&rsquo;ll give you the next open slot.
          <Confirm item="responseTime" />
        </>
      ),
    },
    {
      q: "Do you come out on weekends?",
      a: (
        <>
          One customer, Shannon K., wrote that 3-D Air sent someone out on a Sunday. Call to ask about after-hours and emergency visits.
          <Confirm item="afterHours" />
        </>
      ),
    },
    {
      q: "What will the repair cost?",
      a: (
        <>
          It depends on what failed, and you&rsquo;ll hear the price before the work starts.
          <Confirm item="diagnosticFee" /> If replacing the system makes more sense, the estimate on new equipment is free.
        </>
      ),
    },
    {
      q: "Is the repair guaranteed?",
      a: (
        <>
          Yes. 3-D Air&rsquo;s work is guaranteed and under warranty.
          <Confirm item="warranty" />
        </>
      ),
    },
    {
      q: "Which brands do you work on?",
      a: (
        <>
          We sell Trane, Mitsubishi, Honeywell, Reme Halo and Ecobee.
          <Confirm item="brandsServiced" />
        </>
      ),
    },
    {
      q: "Should I repair or replace?",
      a: (
        <>
          We&rsquo;ll tell you what we&rsquo;d do in your position. If a new system is the better call, the estimate is free and financing is available through {site.financingPartner}.
        </>
      ),
    },
    {
      q: "Are you licensed and insured?",
      a: (
        <>
          Yes. 3-D Air is licensed, bonded and insured. TACL #<span className="font-mono">____</span>
          <Confirm item="license" />
        </>
      ),
    },
  ],
};

/** AC Repair in Manvel: the first city page and the pattern for the rest. */
export const manvel: CityContent = {
  city: "Manvel",
  state: "TX",
  service: "AC repair",
  lead: (
    <>
      3-D Air is a Manvel business, not a Houston company with a Manvel page. When your AC stops, the truck leaves from {site.address.street}.
    </>
  ),
  introTitle: "Manvel homes work their AC hard.",
  intro: [
    <>
      Summers here are long, hot and humid, and an air conditioner in Manvel runs for most of the year. That is a lot of hours on a compressor and a lot of water through a drain line.
    </>,
    <>
      Homes in Manvel run from new subdivisions to older houses on a few acres, and they don&rsquo;t fail the same way. Whichever one you live in, the call is the same: <Phone />.
    </>,
  ],
  neighborhoodSlots: 5,
  reviews: ["donald", "kevin"],
  faqs: [
    {
      q: "Where is 3-D Air?",
      a: (
        <>
          {site.address.street}, {site.address.city}, {site.address.state} {site.address.zip}.{" "}
          <a href={site.mapsHref} target="_blank" rel="noopener noreferrer" className="text-ice underline underline-offset-4">
            Get directions
          </a>
        </>
      ),
    },
    {
      q: "Do you only work in Manvel?",
      a: (
        <>
          No. We also work in Pearland, Alvin and Iowa Colony. If you&rsquo;re not sure about your address, call <Phone />.
        </>
      ),
    },
    {
      q: "When are you open?",
      a: (
        <>
          Mon–Fri 8:00–4:30.
          <Confirm item="hours" /> After-hours and emergency calls:
          <Confirm item="afterHours" />
        </>
      ),
    },
    {
      q: "Is the estimate really free?",
      a: <>Yes. 3-D Air offers free estimates, and financing is available through {site.financingPartner}.</>,
    },
    {
      q: "Is the work guaranteed?",
      a: (
        <>
          Yes. The work is guaranteed and under warranty.
          <Confirm item="warranty" />
        </>
      ),
    },
  ],
};
