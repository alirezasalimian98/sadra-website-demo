import {
  ContactFormMapSection,
  ContactHero,
  ContactInfoSection,
} from "@/components";

export default function ContactPage() {
  return (
    <main className="flex flex-col gap-8 mb-22  ">
      <ContactHero />
      {/* next sections ... */}
      <section id="contact-form" className="min-h-[400px] ">
        <ContactInfoSection />
        <ContactFormMapSection />
      </section>
    </main>
  );
}
