"use client";

import React from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";

interface FAQHeroProps {
  className?: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const CATEGORIES = [
  { id: "all", label: "همه" },
  { id: "products", label: "محصولات" },
  { id: "contact", label: "تماس با ما" },
  { id: "terms", label: "قوانین و شرایط" },
];

export function FAQhero({
  className,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}: FAQHeroProps) {
  return (
    <section
      className={cn(
        "hero-rtl relative isolate min-h-[528px] flex items-center justify-center overflow-hidden text-white",
        className
      )}
      style={{
        background: "linear-gradient(274.3deg, #0F2A60 0%, #375EAD 100%)",
      }}
    >
      {/* Background vector */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <Image
          width={780}
          height={528}
          alt="logo vector"
          src={"/images/aboutus/logo-vector.svg"}
          className="absolute left-0 top-0 h-[528px] w-[780px] mix-blend-soft-light"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex w-full flex-col items-center gap-12 px-4 py-20">
        {/* Title */}
        <h2 className="text-center font-noora text-2xl font-semibold leading-[44px] text-white sm:text-3xl md:text-[28px]">
          پرسش‌های متداول
        </h2>

        {/* Search Bar */}
        <div className="relative w-full max-w-[692px]">
          <div className="flex items-center gap-2 rounded-[10px] border border-grey-400 bg-white px-4 py-4">
            <Icon
              icon="hugeicons:search-01"
              className="h-6 w-6 shrink-0 text-grey-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="جستجو در سوالات متداول..."
              className="w-full font-noora text-sm text-grey-500 outline-none placeholder:text-grey-400"
            />
          </div>
        </div>

        {/* Category Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={cn(
                "flex items-center gap-1.5 rounded-[10px] border px-3 py-2 font-noora text-xs transition-colors",
                selectedCategory === category.id
                  ? "border-primary-main bg-primary-main text-white"
                  : "border-grey-400 bg-white text-grey-500 hover:border-grey-500"
              )}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQhero;
