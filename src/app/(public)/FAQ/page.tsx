"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

const FAQHero = dynamic(
  () => import("@/components").then((mod) => ({ default: mod.FAQHero })),
  { ssr: false }
);

const FAQCategories = dynamic(
  () => import("@/components").then((mod) => ({ default: mod.FAQCategories })),
  { ssr: false }
);

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  return (
    <main
      className="min-h-screen bg-background-50 flex flex-col gap-20"
      dir="rtl"
    >
      <FAQHero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
      <FAQCategories
        searchQuery={searchQuery}
        selectedCategory={
          selectedCategory === "all" ? undefined : selectedCategory
        }
      />
    </main>
  );
}
