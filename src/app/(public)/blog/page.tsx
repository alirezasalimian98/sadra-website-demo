import { BlogHero, BlogContent } from "@/components";

export const metadata = {
  title: "وبلاگ صدرا افزار | آخرین مقالات و اخبار",
  description: "آخرین مقالات، اخبار و آموزش‌های تخصصی در حوزه نرم‌افزارهای مدیریت کسب‌وکار",
};

export default function BlogPage() {
  return (
    <main className="flex flex-col" dir="rtl">
      <BlogHero />
      <BlogContent />
    </main>
  );
}
