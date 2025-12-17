// src/app/(public)/about/page.tsx

import {
  AboutCustomersSection,
  AboutGradientMapSection,
  AboutHero,
  AboutHistoryBanner,
  AboutMidSec,
  AboutValuesSection,
  ActivityAreasSection,
} from "@/components";
import AboutCertificatesSection from "@/components/pages/about/About Certificates&Memberships";

export default function AboutPage() {
  return (
    <main
      className="min-h-screen bg-background-50 flex flex-col gap-20  "
      dir="rtl"
    >
      <AboutHero />
      <AboutMidSec />
      <AboutHistoryBanner />
      <ActivityAreasSection />
      <AboutValuesSection />
      <AboutCustomersSection />
      <AboutCertificatesSection />
      <AboutGradientMapSection />
      {/* Add the rest of your about sections here */}
    </main>
  );
}
