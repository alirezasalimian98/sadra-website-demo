"use client";

import React from "react";
import { Icon } from "@iconify/react";
import Image from "next/image";
import { useTheme } from "next-themes";

type Stat = {
  value: string;
  label: string;
  icon: string; // iconify name
};

const STATS: Stat[] = [
  {
    value: "+1000",
    label: "مشتری\nدر سراسر کشور",
    icon: "akar-icons:person-check",
  },
  {
    value: "+25",
    label: "سال\nخدمت رسانی",
    icon: "mdi:calendar-check-outline",
  },
  { value: "%98.7", label: "نرخ\nرضایت مشتری", icon: "ph:seal-check" },
  { value: "+100", label: "محصول\nکاربردی", icon: "mdi:cube-outline" },
];

export default function AboutHistoryBanner() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  return (
    <section className="w-full  rtl">
      <div className="mx-auto w-full max-w-[1416px] px-3 sm:px-4 md:px-6">
        <div
          className="
            relative overflow-hidden rounded-[28px] sm:rounded-[32px] md:rounded-[36px] lg:rounded-[40px]
            bg-[linear-gradient(283.17deg,#0F2A60_0.6%,#375EAD_100%)]
            min-h-[420px] sm:min-h-[440px] md:min-h-[468px]
            py-10 sm:py-12 md:py-12 lg:py-0 xl:py-0 2xl:py-0
          "
        >
          {/* White overlay (Figma: mix-blend multiply, 0.4 opacity) */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[28px] sm:rounded-[32px] md:rounded-[36px]
             lg:rounded-[40px] bg-white-main opacity-40 mix-blend-multiply"
            aria-hidden
          />
          <div
            className="absolute inset-0 w-full h-full rounded-[40px]"
            style={{
              background: isDark
                ? "linear-gradient(283.17deg, #38BDF8 0.6%, #7DD3FC 100%)"
                : "linear-gradient(283.17deg, #0F2A60 0.6%, #375EAD 100%)",
            }}
          />

          {/* White Overlay */}
          <div
            className="absolute inset-0 w-full h-full 
          bg-white-main mix-blend-multiply opacity-40 rounded-[40px]"
            style={{ mixBlendMode: "multiply" }}
          />

          {/* Background Pattern Images */}
          <div
            className="absolute inset-0 w-full h-full overflow-hidden hidden 
        lg:block pointer-events-none rounded-[40px]"
          >
            <div className="relative w-full h-full">
              <Image
                src="/images/section/info/sadra-info-background.png"
                alt="Background Pattern"
                width={709}
                height={473}
                className="absolute left-0 top-0 opacity-70"
                style={{ mixBlendMode: "multiply" }}
              />
              <Image
                src="/images/section/info/sadra-info-background.png"
                alt="Background Pattern"
                width={710}
                height={473}
                className="absolute left-[706px] top-0 opacity-70"
                style={{ mixBlendMode: "multiply" }}
              />
            </div>
          </div>

          {/* Background images placeholders (you will replace) */}
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            {/* left bg image placeholder */}
            {/* Center Logo Overlay (in front of content) */}
            <div className="pointer-events-none absolute right-170 inset-0 z-20 flex items-center justify-center">
              <Image
                width={292}
                height={198}
                alt="sadra logo"
                src="/images/aboutus/about-banner-logo.svg"
                className="
      opacity-90
      w-[160px] h-auto
      sm:w-[200px]
      md:w-[240px]
      lg:w-[292px]
      xl:w-[292px]
      2xl:w-[292px]
    "
                priority
              />
            </div>
          </div>

          {/* Content */}
          <div
            className="
              relative z-10
              flex flex-col lg:flex-row
              items-end lg:items-center
              justify-between
              gap-10 sm:gap-12 md:gap-12 lg:gap-8 xl:gap-8 2xl:gap-8
              px-5 sm:px-8 md:px-10 lg:px-12 xl:px-14 2xl:px-16
              h-full
            "
          >
            {/* Right side: text + stats (matches about block on the right in Figma) */}
            <div
              className="
                w-full lg:w-[560px]
                flex flex-col items-end
                gap-8 sm:gap-10 md:gap-10 lg:gap-10 xl:gap-10 2xl:gap-10
              "
            >
              <div className="w-full flex flex-col items-end p-8 gap-2 sm:gap-3 md:gap-3">
                <h2
                  className="
                    m-0 w-full flex flex-col text-right font-noora font-semibold
                    text-[22px] leading-9
                    sm:text-[28px] sm:leading-[44px]
                    md:text-[32px] md:leading-[50px]
                    lg:text-[36px] lg:leading-[56px]
                    xl:text-[36px] xl:leading-[56px]
                    2xl:text-[36px] 2xl:leading-[56px]
                    text-white-main
                    whitespace-pre-line
                  "
                >
                  {" "}
                  <span className="text-secondary-main">صدرا افزار</span>
                  در مسیر پیشرفت
                </h2>
              </div>

              {/* Stats grid (wrap) */}
              <div
                className="
                  w-full
                  grid grid-cols-1
                  sm:grid-cols-2 md:grid-cols-2
                  gap-6 sm:gap-8 md:gap-10 lg:gap-10 xl:gap-10 2xl:gap-10
                "
              >
                {STATS.map((s) => (
                  <div
                    key={s.value}
                    className="
                      relative
                      flex items-center justify-start gap-8
                      min-w-[200px]
                      pb-3
                      border-b border-primary-500/80
                    "
                  >
                    {/* label */}

                    {/* value + icon */}
                    <div className="flex flex-col items-center justify-center">
                      <div
                        className="
                          font-noora font-semibold text-center
                          text-[26px] leading-10
                          sm:text-[30px] sm:leading-[50px]
                          md:text-[32px] md:leading-[54px]
                          lg:text-[36px] lg:leading-[59px]
                          xl:text-[36px] xl:leading-[59px]
                          2xl:text-[36px] 2xl:leading-[59px]
                          text-white-main
                        "
                      >
                        {s.value}
                      </div>
                    </div>
                    <p
                      className="
                        m-0 text-right font-noora font-medium
                        text-[16px] leading-7
                        sm:text-[18px] sm:leading-8
                        md:text-[18px] md:leading-8
                        lg:text-[20px] lg:leading-8
                        xl:text-[20px] xl:leading-8
                        2xl:text-[20px] 2xl:leading-8
                        text-white-main
                        whitespace-pre-line
                      "
                    >
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Left side: logo placeholder (Figma logo block at left-bottom) */}
            <div
              className="
                w-full lg:w-auto
                flex justify-start lg:justify-start
                items-end
                pb-0 lg:pb-10 xl:pb-10 2xl:pb-10
              "
            >
              <div
                className="
                  relative
                  w-[180px] h-[120px]
                  sm:w-[220px] sm:h-[150px]
                  md:w-[260px] md:h-[175px]
                  lg:w-[292px] lg:h-[198px]
                  xl:w-[292px] xl:h-[198px]
                  2xl:w-[292px] 2xl:h-[198px]
                  opacity-90
                "
              >
                {/* put your logo SVG/Image here */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
