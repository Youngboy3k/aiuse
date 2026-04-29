import { HeroSection } from "@/components/sections/HeroSection";
import { RegulationBadges } from "@/components/sections/RegulationBadges";
import { ShadowAIRisk } from "@/components/sections/ShadowAIRisk";
import { WhyUs } from "@/components/sections/WhyUs";
import { WhatYouGet } from "@/components/sections/WhatYouGet";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { GlobalRegulation } from "@/components/sections/GlobalRegulation";
import { InvitationSection } from "@/components/sections/InvitationSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <RegulationBadges />
      <ShadowAIRisk />
      <WhyUs />
      <WhatYouGet />
      <HowItWorks />
      <GlobalRegulation />
      <InvitationSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
