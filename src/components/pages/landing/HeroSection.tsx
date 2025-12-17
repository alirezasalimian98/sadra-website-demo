"use client";

import Image from "next/image";
import { CustomButton } from "@/components/custom-ui";
import { Icon } from "@iconify/react";
import { useTheme } from "next-themes";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

// LEFT side images - scrolling from left to right
const LEFT_IMAGES = [
  {
    src: "/images/hero/dashboard-animation/subimage-1.png",
    alt: "تصویر داشبورد 1",
  },
  {
    src: "/images/hero/dashboard-animation/subimage-2.png",
    alt: "تصویر داشبورد 2",
  },
  {
    src: "/images/hero/dashboard-animation/subimage-3.png",
    alt: "تصویر داشبورد 3",
  },
  {
    src: "/images/hero/dashboard-animation/subimage-4.png",
    alt: "تصویر داشبورد 4",
  },
  {
    src: "/images/hero/dashboard-animation/subimage-5.png",
    alt: "تصویر داشبورد 5",
  },
  {
    src: "/images/hero/dashboard-animation/subimage-6.png",
    alt: "تصویر داشبورد 6",
  },
  {
    src: "/images/hero/dashboard-animation/subimage-7.png",
    alt: "تصویر داشبورد 7",
  },
  {
    src: "/images/hero/dashboard-animation/subimage-8.png",
    alt: "تصویر داشبورد 8",
  },
];

// RIGHT side images - scrolling from right to left
const RIGHT_IMAGES = [
  {
    src: "/images/hero/dashboard-animation/subimage-1.png",
    alt: "تصویر داشبورد 1",
  },
  {
    src: "/images/hero/dashboard-animation/subimage-2.png",
    alt: "تصویر داشبورد 2",
  },
  {
    src: "/images/hero/dashboard-animation/subimage-3.png",
    alt: "تصویر داشبورد 3",
  },
  {
    src: "/images/hero/dashboard-animation/subimage-4.png",
    alt: "تصویر داشبورد 4",
  },
  {
    src: "/images/hero/dashboard-animation/subimage-5.png",
    alt: "تصویر داشبورد 5",
  },
  {
    src: "/images/hero/dashboard-animation/subimage-6.png",
    alt: "تصویر داشبورد 6",
  },
  {
    src: "/images/hero/dashboard-animation/subimage-7.png",
    alt: "تصویر داشبورد 7",
  },
  {
    src: "/images/hero/dashboard-animation/subimage-8.png",
    alt: "تصویر داشبورد 8",
  },
];

export function HeroSection() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section
      ref={ref}
      className={cn(
        "relative w-full overflow-hidden scroll-animate",
        isVisible && "animate-fade-in",
      )}
    >
      {/* ========================================= 
          HERO TOP SECTION - Background SVG Images
          ========================================= */}
      <div className="relative min-h-[600px]">
        {/* Light Mode Background SVG */}
        {!isDark && (
          <Image
            src="/images/hero/hero-light-background.svg"
            alt="Hero Background Light"
            fill
            className="absolute inset-0 object-cover object-left"
            priority
            style={{ objectPosition: "left center" }}
          />
        )}

        {/* Dark Mode Background SVG */}
        {isDark && (
          <Image
            src="/images/hero/hero-dark-background.svg"
            alt="Hero Background Dark"
            fill
            className="absolute inset-0 object-cover object-left"
            priority
            style={{ objectPosition: "left center" }}
          />
        )}

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center pt-48 px-4">
          {/* Title Section */}
          <div className="flex flex-col items-center gap-5 max-w-[672px] text-center">
            {/* Main Headline */}
            <h1 className="h1 text-white-main">
              از حسابداری ساده تا{" "}
              <span className="text-secondary-main">هوش مصنوعی</span> صنعتی
            </h1>

            {/* Subheadline */}
            <p className="text-white-main text-2xl leading-[38px] font-normal">
              راهکارهای نرم‌افزاری اختصاصی برای صنعت{" "}
              <span className="text-secondary-main">آهن</span> و{" "}
              <span className="text-secondary-main">فولاد</span>
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-row items-center gap-6 mt-12 px-10 max-sm:flex-col">
            <CustomButton
              variant="outline"
              size="lg"
              className="border-white-main text-white-main hover:bg-white-main/10 min-w-[284px] h-12 rounded-xl border-[1.5px]"
            >
              مشاهده قیمت و پلن‌ها
            </CustomButton>

            <CustomButton
              variant="secondaryFilled"
              size="lg"
              className="min-w-[284px] h-12 rounded-xl btn-shine"
              icon={
                <Icon icon="hugeicons:arrow-left-02" width="24" height="24" />
              }
            >
              درخواست دمو
            </CustomButton>
          </div>
        </div>
      </div>

      {/* ========================================= 
          DASHBOARD ANIMATION SECTION - Light Background
          ========================================= */}
      <div className="relative bg-background-50 py-20">
        {/* Main Dashboard Image - Centered & On Top */}
        <div className="relative z-30 flex justify-center px-4">
          <Image
            src="/images/hero/dashboard-animation/mainimage.png"
            alt="داشبورد صدرا"
            width={665}
            height={428}
            priority
            className="drop-shadow-2xl w-full max-w-[665px] h-auto"
            style={{ width: "100%", maxWidth: "665px", height: "auto" }}
          />
        </div>

        {/* Animated Sub-Images - Continuous Seamless Loop - Hidden on mobile/tablet */}
        <div className="absolute inset-0 hidden md:flex items-center justify-center overflow-hidden pointer-events-none">
          {/* LEFT SIDE - Scrolling left to right */}
          <div className="absolute inset-y-0 left-0 right-1/2 overflow-hidden">
            <div className="flex items-center h-full animate-marquee-left-seamless">
              {/* Duplicate arrays 4 times for seamless infinite loop - ensures all 8 images scroll through */}
              {[
                ...LEFT_IMAGES,
                ...LEFT_IMAGES,
                ...LEFT_IMAGES,
                ...LEFT_IMAGES,
              ].map((img, idx) => (
                <div
                  key={`left-${idx}`}
                  className="shrink-0 w-[350px] h-[360px] mx-4 "
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={350}
                    height={360}
                    className="opacity-50 w-full h-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE - Scrolling right to left */}
          <div className="absolute inset-y-0 left-1/2 right-0 overflow-hidden">
            <div className="flex items-center h-full animate-marquee-right-seamless">
              {/* Duplicate arrays 4 times for seamless infinite loop - ensures all 8 images scroll through */}
              {[
                ...RIGHT_IMAGES,
                ...RIGHT_IMAGES,
                ...RIGHT_IMAGES,
                ...RIGHT_IMAGES,
              ].map((img, idx) => (
                <div
                  key={`right-${idx}`}
                  className="shrink-0 w-[350px] h-[360px] mx-4 flex-shrink-0"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={350}
                    height={360}
                    className="opacity-50 w-full h-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
