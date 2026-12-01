import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Instrument_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MotionProvider from "@/components/MotionProvider";
import StickyCallBar from "@/components/StickyCallBar";
import "./globals.css";

const display = Big_Shoulders({ subsets: ["latin"], variable: "--font-shoulders", display: "swap" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://3-dair.com"),
  title: {
    default: "AC Repair & HVAC in Manvel, TX | 3-D Air",
    template: "%s | 3-D Air",
  },
  description:
    "Manvel's 4.9-star heating and air team. AC repair, installation, maintenance, mini-splits and indoor air quality. Free estimates and financing. Call (281) 858-3333.",
  openGraph: {
    type: "website",
    siteName: "3-D Air",
    title: "AC Repair & HVAC in Manvel, TX | 3-D Air",
    description: "Manvel's 4.9-star heating and air team. Free estimates and financing. Call (281) 858-3333.",
    images: ["/brand/logo.png"],
  },
  // Pitch mockup with unverified details: keep it out of search until launch.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#040916",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-heat focus:px-4 focus:py-2 focus:text-ink-950">
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <StickyCallBar />
        </MotionProvider>
      </body>
    </html>
  );
}
