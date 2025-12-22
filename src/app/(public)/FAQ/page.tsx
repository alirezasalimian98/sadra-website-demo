"use client";

import { useState } from "react";
import { FAQCategories, FAQHero } from "@/components";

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
