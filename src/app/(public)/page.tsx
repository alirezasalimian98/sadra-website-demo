import {
  HeroSection,
  ActivityAreasSection,
  OurProductsSection,
  OurCustomersSection,
  CustomersOpinionsSection,
  ServicesSection,
  SolutionsSection,
  InfographySection,
  FAQSection,
  UseOurServiceSection,
} from "@/components/pages/landing";

export default function Home() {
  return (
    <main className="min-h-screen bg-background-50 flex flex-col " dir="rtl">
      <HeroSection />
      <ActivityAreasSection />
      <OurProductsSection />
      <ServicesSection />
      <SolutionsSection />
      <OurCustomersSection />
      <CustomersOpinionsSection />
      <InfographySection />
      <UseOurServiceSection />
      <FAQSection />
    </main>
  );
}
