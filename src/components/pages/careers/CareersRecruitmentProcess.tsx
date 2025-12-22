"use client";

import React from "react";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";

const steps = [
  {
    id: 1,
    icon: "material-symbols-light:contract-outline-rounded",
    title: "بررسی رزومه",
  },
  {
    id: 2,
    icon: "mdi:video-outline",
    title: "مصاحبه فنی",
  },
  {
    id: 3,
    icon: "mdi:account-tie-outline",
    title: "مصاحبه منابع انسانی",
  },
  {
    id: 4,
    icon: "hugeicons:contracts",
    title: "توافقات نهایی",
  },
  {
    id: 5,
    icon: "mdi:handshake-outline",
    title: "شروع همکاری",
  },
];

export function CareersRecruitmentProcess({
  className,
}: {
  className?: string;
}) {
  return (
    <section
      className={cn(
        "w-full py-12 sm:py-16 md:py-16 lg:py-20 xl:py-20 2xl:py-20",
        className
      )}
    >
      <div className="container mx-auto w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] px-2 sm:px-4 md:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12">
          {/* Title */}
          <h2 className="text-center font-noora text-[28px] font-semibold leading-[44px] text-grey-800">
            فرآیند جذب در صدرا افزار
          </h2>

          {/* Steps */}
          <div className="flex w-full flex-col items-center gap-8 rounded-[20px] px-6 py-8 sm:px-10 lg:flex-row lg:gap-10 lg:px-10 border border-primary-main">
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                {/* Step Card */}
                <div className="flex flex-1 flex-col items-start gap-4">
                  {/* Icon */}
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-secondary-secondary">
                    <Icon
                      icon={step.icon}
                      className="h-7 w-7 text-secondary-main"
                    />
                  </div>

                  {/* Title */}
                  <h4 className="text-right font-noora text-[20px] font-semibold leading-8 text-grey-800">
                    {step.title}
                  </h4>
                </div>

                {/* Vertical Divider - not after the last step */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block">
                    <div className="h-[90px] w-px bg-primary-700" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CareersRecruitmentProcess;
