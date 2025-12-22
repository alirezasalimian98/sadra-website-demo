import {
  CareersHero,
  CareersValues,
  CareersBenefits,
  CareersServiceDepts,
  CareersRecruitmentProcess,
  CareersApplicationForm,
  CareersFAQ,
} from "@/components/pages/careers";

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-background-50 flex flex-col" dir="rtl">
      <CareersHero />
      <CareersValues />
      <CareersBenefits />
      <CareersServiceDepts />
      <CareersRecruitmentProcess />
      <CareersApplicationForm />
      <CareersFAQ />
    </main>
  );
}
