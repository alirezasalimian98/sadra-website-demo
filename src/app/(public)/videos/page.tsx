import { VideosHero, VideosContent } from "@/components";

export default function VideosPage() {
  return (
    <main className="flex flex-col" dir="rtl">
      <VideosHero />
      <VideosContent />
    </main>
  );
}
