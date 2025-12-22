// src/app/(public)/about/page.tsx

import { TermsContent, TermsHero } from "@/components";

export default function TermsOfServicePage() {
  return (
    <main
      className="min-h-screen bg-background-50 flex flex-col gap-20 "
      dir="rtl"
    >
      <TermsHero />
      <TermsContent />
    </main>
  );
}
