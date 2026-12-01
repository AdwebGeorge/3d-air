# 3-D Air website mockup

High-fidelity pitch mockup for a rebuild of [3-dair.com](https://3-dair.com), an HVAC company in Manvel, Texas.
Next.js (App Router), TypeScript, Tailwind CSS v4 and Framer Motion. Fully static: no backend, and the forms are visual only.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

For the real speed (and for Lighthouse), use a production build:

```bash
npm run build && npm run start
```

## Pages

| URL | What it is |
| --- | --- |
| `/` | Home: heat-to-cool hero, trust strip, three paths, house cutaway, reviews, plans, service area, brands, financing, estimate form |
| `/services/ac-repair` | Service page. `ServiceTemplate` is the pattern for every other service page |
| `/ac-repair-manvel-tx` | City page. `CityTemplate` is the pattern for every other city page |
| `/residential`, `/commercial`, `/industrial` | Short landing pages behind the three home-page panels (`SegmentTemplate`) |
| `/before-after` | **Pitch only.** Old vs new Google result, speed scores and a comparison list. Linked from the footer with a "Pitch only" tag |

## Questions for the owners: every CONFIRM tag

Anything unverified shows a small yellow **CONFIRM** tag on the page (hover it to see the question). They all come from `unverified` in `lib/site.ts`.

From the brief:

| # | Question | Shown as | Where it appears |
| --- | --- | --- | --- |
| 1 | What are the office hours? | Mon–Fri 8:00–4:30 | Footer, closing call band (every page), city page FAQ |
| 2 | Do you take after-hours or emergency calls? When, and is there an extra fee? | "After-hours and emergency calls" | Footer, AC Repair FAQ, city page FAQ |
| 3 | What is the TACL license number? | TACL #____ | Trust strip, footer, AC Repair FAQ |
| 4 | Is the Silver maintenance plan $200 a year? | $200 / yr | Home, maintenance plans |
| 5 | Is the Gold maintenance plan $300 a year? | $300 / yr | Home, maintenance plans |
| 6 | Do plan members get 10% off repairs? Both plans or only Gold? | 10% off repairs (shown on both) | Home, maintenance plans |
| 7 | What year was 3-D Air founded? | "Serving Manvel since ____" | Footer |
| 8 | Who owns 3-D Air, and how should the name appear? | Owner: ____ | Footer |
| 9 | How long is the warranty on repairs and on new installs? | "guaranteed and under warranty" | AC Repair step 3 and FAQ, city page FAQ |

Added while building, because the mockup depends on the answer:

| # | Question | Shown as | Where it appears |
| --- | --- | --- | --- |
| 10 | Can customers text (281) 858-3333, or is there another number for texts? | "Text" button | Sticky mobile bar (every page) |
| 11 | Is there a diagnostic or trip fee, is it waived with the repair, and does the tech quote the price before starting? | "gives you the price before any work starts" | AC Repair step 2 and FAQ |
| 12 | How quickly can you usually get a tech out? | "the next open slot" | AC Repair step 1 and FAQ |
| 13 | Do you repair all brands, or only the ones you sell? | List of brands sold | AC Repair FAQ |
| 14 | What are Derek's, Leo's and John's roles? (Only Kylie = dispatch is known.) | "Role" | Home, "People you'll actually talk to" |

## Every placeholder

Placeholders show a blue **PLACEHOLDER** tag or a striped box. Nothing here is stock photography.

| Placeholder | Where | What is needed |
| --- | --- | --- |
| Photo: Kylie at the dispatch desk | Home, people row | Real photo |
| Photo: Derek with a customer | Home, people row | Real photo |
| Photo: Leo on a job site | Home, people row | Real photo |
| Photo: John beside the truck | Home, people row | Real photo |
| What's included in Silver | Home, maintenance plans | Visits per year and what gets checked |
| What's included in Gold | Home, maintenance plans | Visits per year and what gets checked |
| Wells Fargo application link | Home, financing "Apply" button | The real application URL (the button currently goes nowhere) |
| [Neighborhood 1] to [Neighborhood 5] | City page intro | Manvel neighborhood names |
| Photo: a finished install at a Manvel home | `/residential` | Real photo |
| Hero background video (stock clip) | Home, hero | Footage of a real 3-D Air install, if they have it |
| Commercial copy and photo | `/commercial` | Kinds of buildings and equipment they work on, plus a job photo |
| Industrial copy and photo | `/industrial` | Kinds of facilities and systems they work on, plus a job photo |

Also not real yet:

- **Forms** are visual only. Submitting shows "Demo form: nothing was sent."
- **Brand names** (Trane, Mitsubishi, Honeywell, Reme Halo, Ecobee) are set in type. Swap in official dealer logos once the owners confirm which they are allowed to use.
- **The thermostat in the hero** (98°F dropping to 72°F) is scene dressing for the heat-to-comfort idea, not a claim.
- **Draft copy to read with the owners:** the three AC symptom explanations, the three visit steps, and the two paragraphs about Manvel homes on the city page. They are written from general HVAC and local knowledge, not from anything the owners said.
- **The service-area map** is stylised. Towns are placed by real bearing and rough distance from Manvel. Worth asking for the full list of towns they serve.

## Honesty rules this build follows

- Business facts live in `lib/site.ts`. The four customer quotes are verbatim, first name and last initial only.
- No invented statistics, awards, certifications, years in business, bios, prices or extra reviews.
- Structured data on the home page contains only the verified name, phone, address and towns served.
- The whole site is set to `noindex` in `app/layout.tsx` while it holds unverified details. Remove that at launch.
- "Before" facts on `/before-after` were read from the live site's HTML on December 1, 2026 (`lib/pitch.ts`).

## Reusable components

| Component | Purpose |
| --- | --- |
| `Header` | Fixed header: logo, navigation, orange call button, mobile menu |
| `StickyCallBar` | Mobile bar on every page: Call, Text, Free Estimate (jumps to `#estimate`) |
| `ReviewBlock` | One verbatim quote at three sizes: `poster`, `feature`, `standard` |
| `ServiceTemplate` | Service page: symptoms, three-step visit, review, FAQs, sticky estimate form |
| `CityTemplate` | City page: local intro, neighborhood placeholders, reviews, service list, FAQ, map |
| `SegmentTemplate` | Residential, Commercial and Industrial landing pages |
| `Hero` | Heat-to-cool scene over a looping background video, with the spinning logo fan |
| `HouseCutaway` (via `LazyHouse`) | Isometric house with six service hotspots and scroll-driven airflow |
| `Confirm`, `Placeholder` | The CONFIRM tag and the labeled stand-ins |
| `TiltCard`, `Reveal` | Cursor tilt and scroll-in motion |
| `EstimateForm`, `FAQ`, `Stars`, `AreaMap`, `PageHero`, `ClosingCTA` | Shared building blocks |

To add a service or city page, copy the object in `lib/content.tsx`, change the copy, and add a route that passes it to the template.

## Design notes

- **Palette** is sampled from the logo: orange-red `#ed5e3c` and red `#ea4039` for heat, blue `#026eb7` and `#46a1d7` for cool, on deep navy `#040916`. Orange is used only for actions (call and estimate buttons).
- **Type:** Big Shoulders for headlines, Instrument Sans for body, both self-hosted through `next/font`.
- **The logo's fan really spins.** `public/brand/logo-base.png` is the original logo with the fan removed and the artwork behind it rebuilt; `public/brand/fan.png` is the fan on its own, rotated around its hub. `public/brand/logo.png` is the untouched original.
- **Hero video:** a looping clip of a running condenser plays behind the hero, with the heat and cool layers on top. The served files are in `public/hero` (about 400 KB for desktop, 340 KB for a portrait cut on phones, plus poster frames). They were encoded from the 4K original, `public/brand/17681995_3840_2160_24fps.mp4`, which the site does not load. It is a stock clip: ask the owners for footage of one of their own installs.
- **Motion** uses transforms and opacity. The hero's heat and cool layers are tied to scroll position; the logo's fan speeds up with scroll velocity, and the video plays slower in the heat and faster once the scene cools.
- **Reduced motion:** with "reduce motion" turned on, the video is not loaded (the poster frame shows), and the fan, haze drift, count-up and airflow stop. The colour change from hot to cool still follows the scroll.
- **Loading:** the hero shows a small poster image first and fetches the video once the page is idle (never for data-saver visitors). The house cutaway's code is fetched only when the visitor scrolls near it.
