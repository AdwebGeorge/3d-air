/**
 * Data for the pitch-only Before / After page.
 * "Before" facts were read from the HTML of https://3-dair.com on the date below.
 * Lighthouse numbers are lab runs (mobile preset, median of three) and will vary a little run to run.
 */
export const pitch = {
  checkedOn: "December 1, 2026",
  before: {
    title: "3-dair.com | 3-dair.com",
    url: "https://3-dair.com",
  },
  after: {
    title: "AC Repair & HVAC in Manvel, TX | 3-D Air",
    url: "https://3-dair.com",
    description:
      "Manvel's 4.9-star heating and air team. AC repair, installation, maintenance, mini-splits and indoor air quality. Free estimates and financing. Call (281) 858-3333.",
  },
  /** Mobile Lighthouse performance score, 0-100. `null` renders as "not measured". */
  lighthouse: {
    before: 90 as number | null, // runs: 73, 91, 90
    after: 100 as number | null, // runs: 100, 100, 100 (production build served locally)
  },
  rows: [
    {
      topic: "Google result title",
      before: "“3-dair.com | 3-dair.com”. The domain, twice. No service, no city.",
      after: "“AC Repair & HVAC in Manvel, TX | 3-D Air”. What you do and where, then the name.",
    },
    {
      topic: "Description under the title",
      before: "No meta description, so Google picks whatever text it finds.",
      after: "A written description on every page with the rating, the services and the phone number.",
    },
    {
      topic: "Pages Google can rank",
      before: "One page (plus a Resources page) has to rank for every service and every town.",
      after: "A page per service and a page per city, each built from one reusable template.",
    },
    {
      topic: "Calling from a phone",
      before: "The phone number is plain text. No tap-to-call link in the page.",
      after: "Every phone number is a tap-to-call link, and a Call | Text | Free Estimate bar stays on screen.",
    },
    {
      topic: "Headings",
      before: "Two main headings (“Air & Heating”, “Your local HVAC Professionals”). Neither names Manvel.",
      after: "One main heading per page: “Manvel's 4.9-star heating and air team.”",
    },
    {
      topic: "Business details for Google",
      before: "No structured data, so Google has to guess the name, address and phone.",
      after: "HVAC business schema with the name, address, phone and service area.",
    },
    {
      topic: "Sharing a link",
      before: "No Open Graph tags, so a shared link has no title card or image.",
      after: "Title, description and logo set for link previews.",
    },
    {
      topic: "Reading on a phone",
      before: "Pinch-to-zoom is switched off for visitors.",
      after: "Zoom is left on, and the layout is designed for a phone first.",
    },
  ],
} as const;
