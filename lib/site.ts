/**
 * Single source of truth for everything the site says about 3-D Air.
 *
 * VERIFIED facts came from the brief. Anything under `unverified` is rendered with a
 * visible CONFIRM tag and listed in the README so it can become a question for the owners.
 * Do not add statistics, awards, certifications or bios here unless the owners supply them.
 */

export const site = {
  name: "3-D Air",
  tagline: "Residential, commercial and industrial HVAC",
  phone: "(281) 858-3333",
  phoneHref: "tel:+12818583333",
  smsHref: "sms:+12818583333",
  address: {
    street: "22107 Hwy 6",
    city: "Manvel",
    state: "TX",
    zip: "77578",
  },
  mapsHref: "https://www.google.com/maps/search/?api=1&query=22107+Hwy+6+Manvel+TX+77578",
  rating: 4.9,
  reviewCount: 114,
  financingPartner: "Wells Fargo",
  serviceArea: ["Manvel", "Pearland", "Alvin", "Iowa Colony"],
} as const;

/** Each entry is shown with a CONFIRM tag. `value` is the unverified working assumption. */
export const unverified = {
  hours: { value: "Mon–Fri 8:00–4:30", ask: "What are the office hours? (Mon–Fri 8:00–4:30?)" },
  afterHours: { value: "After-hours and emergency calls", ask: "Do you take after-hours or emergency calls? When, and is there an extra fee?" },
  license: { value: "TACL #", ask: "What is the TACL license number?" },
  silverPrice: { value: "$200", ask: "Is the Silver maintenance plan $200 a year?" },
  goldPrice: { value: "$300", ask: "Is the Gold maintenance plan $300 a year?" },
  planDiscount: { value: "10% off repairs", ask: "Do plan members get 10% off repairs? On both plans or only Gold?" },
  founded: { value: "Serving Manvel since ____", ask: "What year was 3-D Air founded?" },
  owner: { value: "Owner name", ask: "Who owns 3-D Air, and how should the name appear on the site?" },
  warranty: { value: "Warranty length", ask: "How long is the warranty on repairs and on new installs?" },
  // Not on the original list, but the mockup depends on them:
  texting: { value: "Text us", ask: "Can customers text (281) 858-3333, or is there a different number for texts?" },
  diagnosticFee: { value: "Diagnostic visit", ask: "Is there a diagnostic or trip fee for repair calls, is it waived with the repair, and does the tech quote the price before starting work?" },
  responseTime: { value: "How soon a tech can come out", ask: "How quickly can you usually get a tech out for a repair call?" },
  brandsServiced: { value: "Brands serviced", ask: "Do you repair all brands, or only the ones you sell?" },
  roles: { value: "Role", ask: "What are Derek's, Leo's and John's roles?" },
} as const;

export type UnverifiedKey = keyof typeof unverified;

/** Real customer quotes, verbatim. First name and last initial only. */
export const reviews = {
  kevin: { quote: "It immediately worked great and we couldn't be happier.", name: "Kevin F." },
  shannon: { quote: "3-D Air sent someone out on a Sunday.", name: "Shannon K." },
  trish: { quote: "Not a better service out there.", name: "Trish S." },
  donald: { quote: "3-D Air is my Go-To and has been for the past 6 or 7 years.", name: "Donald O." },
} as const;

export type ReviewKey = keyof typeof reviews;

/** Staff customers praise by name in reviews. Only Kylie's role is known. */
export const team = [
  { name: "Kylie", role: "Dispatch", photo: "Photo: Kylie at the dispatch desk" },
  { name: "Derek", role: null, photo: "Photo: Derek with a customer" },
  { name: "Leo", role: null, photo: "Photo: Leo on a job site" },
  { name: "John", role: null, photo: "Photo: John beside the truck" },
] as const;

export const brands = [
  { name: "Trane", note: null },
  { name: "Mitsubishi", note: "Mini-splits" },
  { name: "Honeywell", note: null },
  { name: "Reme Halo", note: "Air purifiers" },
  { name: "Ecobee", note: "Thermostats" },
] as const;

export type ServiceKey = "ac-repair" | "installation" | "maintenance" | "heating" | "mini-splits" | "air-quality";

/** The six services shown as hotspots on the house cutaway and listed on city pages. */
export const services: { key: ServiceKey; name: string; short: string; href?: string }[] = [
  {
    key: "ac-repair",
    name: "AC repair",
    short: "Not cooling, blowing warm air or won't turn on. We find the problem and fix it.",
    href: "/services/ac-repair",
  },
  {
    key: "installation",
    name: "Installation",
    short: "New Trane systems with a free estimate first and financing through Wells Fargo.",
  },
  {
    key: "maintenance",
    name: "Maintenance",
    short: "Tune-ups that catch small problems before a Texas summer finds them. Silver and Gold plans.",
  },
  {
    key: "heating",
    name: "Heating",
    short: "Heating repair and replacement, so the first cold front isn't a surprise.",
  },
  {
    key: "mini-splits",
    name: "Mini-splits",
    short: "Mitsubishi mini-splits for garages, additions and the rooms the main system never reaches.",
  },
  {
    key: "air-quality",
    name: "Indoor air quality",
    short: "Reme Halo air purifiers that clean the air your system is already moving.",
  },
];

export const nav = [
  { label: "Residential", href: "/residential" },
  { label: "Commercial", href: "/commercial" },
  { label: "Industrial", href: "/industrial" },
  { label: "AC Repair", href: "/services/ac-repair" },
  { label: "Manvel, TX", href: "/ac-repair-manvel-tx" },
  { label: "Reviews", href: "/#reviews" },
] as const;
