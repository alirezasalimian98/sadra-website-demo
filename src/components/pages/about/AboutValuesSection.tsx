"use client";

import React from "react";
import { Icon } from "@iconify/react";

type ValueItem = {
  title: string;
  icon: string;
};

const VALUES: ValueItem[] = [
  { title: "مسئولیت پذیری", icon: "akar-icons:person-check" },
  { title: "رضایت کاربران", icon: "ph:seal-check" },
  { title: "پشتیبانی فعال", icon: "streamline-plump:customer-support-3" },
  { title: "کیفیت محصولات", icon: "hugeicons:checkmark-circle-02" }, // sample, change if you want
];

export default function AboutValuesSection() {
  return (
    <section className="w-full  rtl">
      {/* same width behavior as your navbar sections: 1416 + px-3/sm/md */}
      <div className="mx-auto w-full max-w-[1416px] px-3 sm:px-4 md:px-6">
        <div
          className="
            flex flex-col items-center
            gap-8 sm:gap-10 md:gap-10 lg:gap-12 xl:gap-12 2xl:gap-12
            py-10 sm:py-12 md:py-12 lg:py-14 xl:py-14 2xl:py-14
          "
        >
          <h2
            className="
              m-0 w-full text-center font-noora font-semibold
              text-[20px] leading-8
              sm:text-[24px] sm:leading-10
              md:text-[26px] md:leading-[42px]
              lg:text-[28px] lg:leading-[44px]
              xl:text-[28px] xl:leading-[44px]
              2xl:text-[28px] 2xl:leading-[44px]
              text-grey-800
            "
          >
            ارزش‌های ما
          </h2>

          <div
            className="
              w-full rounded-[20px]
              border border-grey-200 
              p-5 sm:p-6 md:p-7 lg:px-10 lg:py-8 xl:px-10 xl:py-8 2xl:px-10 2xl:py-8
            "
          >
            {/* Desktop: single row with vertical dividers
               Mobile/Tablet: wraps to 2 columns / 1 column */}
            <div
              className="
                flex flex-col items-stretch gap-6
                sm:grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-8
                lg:flex lg:flex-row lg:items-center lg:justify-between lg:gap-10
              "
            >
              {VALUES.map((item, idx) => (
                <React.Fragment key={item.title}>
                  <div className="flex flex-col items-start gap-4 lg:w-[274px]">
                    <Icon
                      icon={item.icon}
                      width={32}
                      height={32}
                      className="text-secondary-main"
                    />
                    <div className="flex w-full items-center justify-between gap-5">
                      <p
                        className="
                          m-0 w-full text-right font-noora font-semibold
                          text-[18px] leading-7
                          sm:text-[19px] sm:leading-8
                          md:text-[20px] md:leading-8
                          lg:text-[20px] lg:leading-8
                          xl:text-[20px] xl:leading-8
                          2xl:text-[20px] 2xl:leading-8
                          text-grey-800
                        "
                      >
                        {item.title}
                      </p>
                    </div>
                  </div>

                  {/* Vertical divider only on lg+ (like Figma rotated line) */}
                  {idx !== VALUES.length - 1 && (
                    <div
                      className="
                        hidden lg:block
                        h-[90px] w-px
                        bg-primary-700
                        opacity-100
                      "
                      aria-hidden
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
