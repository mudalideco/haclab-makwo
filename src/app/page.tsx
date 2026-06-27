import { HeroSection } from "@/components/sections/HeroSection";
import { TrustStatsSection } from "@/components/sections/TrustStatsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { ServiceAreasSection } from "@/components/sections/ServiceAreasSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FleetSection } from "@/components/sections/FleetSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { CTActionSection } from "@/components/sections/CTActionSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EmergencyBanner } from "@/components/sections/EmergencyBanner";

export default function HomePage() {
  return (
    <>
      {/* Navigation and Hero are in the layout */}
      {/* Section 1 moved to layout as Header (sticky nav) */}

      {/* Section 2 — Hero */}
      <HeroSection />

      {/* Section 3 — Trust Stats (social proof upfront) */}
      <TrustStatsSection />

      {/* Section 4 — How It Works (removes friction early) */}
      <HowItWorksSection />

      {/* Section 5 — Full Services */}
      <ServicesSection />

      {/* Section 6 — Why Choose Us (differentiator) */}
      <WhyChooseUsSection />

      {/* Section 7 — Service Areas (local trust) */}
      <ServiceAreasSection />

      {/* Section 8 — Fleet Section (mobile workshop capability) */}
      <FleetSection />

      {/* Section 9 — About / Founder Story (human connection) */}
      <AboutSection />

      {/* Section 10 — Testimonials (social proof) */}
      <TestimonialsSection />

      {/* Section 11 — Pricing (transparency builds trust) */}
      <PricingSection />

      {/* Section 12 — FAQ (objection handling) */}
      <FAQSection />

      {/* Section 13 — Blog / Tips Teaser (authority) */}
      <BlogSection />

      {/* Section 14 — Final CTA (conversion) */}
      <CTActionSection />

      {/* Section 15 — Contact / Location */}
      <ContactSection />

      {/* Sticky mobile emergency bar */}
      <EmergencyBanner />
    </>
  );
}
