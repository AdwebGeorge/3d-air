import BrandsFinancing from "@/components/BrandsFinancing";
import ClosingCTA from "@/components/ClosingCTA";
import Hero from "@/components/Hero";
import LazyHouse from "@/components/LazyHouse";
import Paths from "@/components/Paths";
import Plans from "@/components/Plans";
import ReviewsSection from "@/components/ReviewsSection";
import ServiceArea from "@/components/ServiceArea";
import TrustStrip from "@/components/TrustStrip";
import { site } from "@/lib/site";

/** Only verified facts go in structured data: name, phone and address. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  name: site.name,
  telephone: "+1-281-858-3333",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: "US",
  },
  areaServed: site.serviceArea.map((name) => ({ "@type": "City", name })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <TrustStrip />
      <Paths />
      <LazyHouse />
      <ReviewsSection />
      <Plans />
      <ServiceArea />
      <BrandsFinancing />
      <ClosingCTA />
    </>
  );
}
