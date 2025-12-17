"use client";

import React from "react";
import Image from "next/image";

const LOGOS = Array.from({ length: 15 }).map((_, i) => ({
  id: i + 1,
  name: `Company ${i + 1}`,
  // sample placeholder (replace later)
  src: "/images/aboutus/customer-logo-1.png",
}));

export default function AboutCustomersSection() {
  return (
    <section className="w-full  rtl">
      {/* same width system as your navbar/other sections */}
      <div className="mx-auto w-full max-w-[1416px] px-3 sm:px-4 md:px-6">
        <div
          className="
            flex flex-col items-center
            gap-8 sm:gap-10 md:gap-12 lg:gap-14 xl:gap-14 2xl:gap-15
            py-10 sm:py-12 md:py-14 lg:py-16 xl:py-16 2xl:py-16
          "
        >
          {/* Title */}
          <div className="flex w-full flex-col items-center gap-3 sm:gap-4 md:gap-5">
            <h2
              className="
                m-0 text-center font-noora font-semibold
                text-[20px] leading-8
                sm:text-[24px] sm:leading-10
                md:text-[26px] md:leading-[42px]
                lg:text-[28px] lg:leading-[44px]
                xl:text-[28px] xl:leading-[44px]
                2xl:text-[28px] 2xl:leading-[44px]
                text-grey-800
              "
            >
              بیش از 100 کسب و کار به صدرا افزار اعتماد کرده‌اند
            </h2>
          </div>

          {/* Logos area */}
          <div
            className="
              w-full
              flex flex-col items-stretch
              gap-6 sm:gap-7 md:gap-8 lg:gap-9 xl:gap-9 2xl:gap-9
            "
          >
            {/* Row 1 */}
            <div
              className="
                w-full
                grid grid-cols-2
                sm:grid-cols-3
                md:grid-cols-4
                lg:grid-cols-5
                xl:grid-cols-5
                2xl:grid-cols-5
                justify-items-center
                gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-12 2xl:gap-12
                px-0 sm:px-4 md:px-8 lg:px-12 xl:px-[60px] 2xl:px-[60px]
              "
            >
              {LOGOS.slice(0, 5).map((logo) => (
                <div
                  key={logo.id}
                  className="
                    relative
                    w-[96px] h-[96px]
                    sm:w-[110px] sm:h-[110px]
                    md:w-[120px] md:h-[120px]
                    lg:w-[140px] lg:h-[140px]
                    xl:w-[140px] xl:h-[140px]
                    2xl:w-[140px] 2xl:h-[140px]
                    rounded-2xl
                    bg-grey-50
                    border border-grey-200
                    overflow-hidden
                  "
                >
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    fill
                    className="object-contain p-4"
                    sizes="140px"
                  />
                </div>
              ))}
            </div>

            {/* Row 2 */}
            <div
              className="
                w-full
                grid grid-cols-2
                sm:grid-cols-3
                md:grid-cols-4
                lg:grid-cols-5
                xl:grid-cols-5
                2xl:grid-cols-5
                justify-items-center
                gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-12 2xl:gap-12
                px-0 sm:px-4 md:px-8 lg:px-12 xl:px-[60px] 2xl:px-[60px]
              "
            >
              {LOGOS.slice(5, 10).map((logo) => (
                <div
                  key={logo.id}
                  className="
                    relative
                    w-[96px] h-[96px]
                    sm:w-[110px] sm:h-[110px]
                    md:w-[120px] md:h-[120px]
                    lg:w-[140px] lg:h-[140px]
                    xl:w-[140px] xl:h-[140px]
                    2xl:w-[140px] 2xl:h-[140px]
                    rounded-2xl
                    bg-grey-50
                    border border-grey-200
                    overflow-hidden
                  "
                >
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    fill
                    className="object-contain p-4"
                    sizes="140px"
                  />
                </div>
              ))}
            </div>

            {/* Row 3 */}
            <div
              className="
                w-full
                grid grid-cols-2
                sm:grid-cols-3
                md:grid-cols-4
                lg:grid-cols-5
                xl:grid-cols-5
                2xl:grid-cols-5
                justify-items-center
                gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-12 2xl:gap-12
                px-0 sm:px-4 md:px-8 lg:px-12 xl:px-[60px] 2xl:px-[60px]
              "
            >
              {LOGOS.slice(10, 15).map((logo) => (
                <div
                  key={logo.id}
                  className="
                    relative
                    w-[96px] h-[96px]
                    sm:w-[110px] sm:h-[110px]
                    md:w-[120px] md:h-[120px]
                    lg:w-[140px] lg:h-[140px]
                    xl:w-[140px] xl:h-[140px]
                    2xl:w-[140px] 2xl:h-[140px]
                    rounded-2xl
                    bg-grey-50
                    border border-grey-200
                    overflow-hidden
                  "
                >
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    fill
                    className="object-contain p-4"
                    sizes="140px"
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
