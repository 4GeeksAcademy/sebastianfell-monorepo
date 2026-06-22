import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { LocationsSection } from "@/components/sections/locations-section";
import { ServicesSection } from "@/components/sections/services-section";
import { WhyHealthCoreSection } from "@/components/sections/why-healthcore-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";

export default function Home() {
  return (
    <>
      <StructuredData />
      <SiteHeader />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyHealthCoreSection />
        <LocationsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
