"use client";

import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { CustomButton } from "@/components/custom-ui";

export function CareersHero({ className }: { className?: string }) {
  const scrollToForm = () => {
    const formSection = document.getElementById("application-form");
    formSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className={cn(
        "relative isolate min-h-[478px] flex items-center overflow-hidden text-white rtl",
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
          src={"images/aboutus/logo-vector.svg"}
          className="absolute left-0 top-0 h-[528px] w-[780px] mix-blend-soft-light 
          bg-[linear-gradient(0deg,rgba(217,217,217,0.03),rgba(217,217,217,0.03)),rgba(217,217,217,0.03)] "
        />
      </div>

      <div className="container mx-auto w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] px-2 sm:px-4 md:px-6 lg:px-8">
        <div className="relative z-10 flex flex-col items-start gap-10 py-[90px]">
          {/* Title Section */}
          <div className="flex w-full flex-col items-start gap-5">
            {/* Eyebrow */}
            <p className="text-right font-noora text-[14px] font-normal leading-6 text-grey-100">
              درخواست همکاری
            </p>

            {/* Main Heading */}
            <h1 className="text-right font-noora text-[28px] font-semibold leading-[44px] text-grey-50">
              به تیم تخصصی صدرا افزار بپیوندید
            </h1>

            {/* Description */}
            <p className="text-right font-noora text-[16px] font-normal leading-[30px] text-grey-50">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
              ستون و سطرآنچنان که لازم است
            </p>
          </div>

          {/* CTA Button */}
          <CustomButton
            size="lg"
            variant="secondaryFilled"
            onClick={scrollToForm}
          >
            درخواست همکاری
          </CustomButton>
        </div>
      </div>
    </section>
  );
}

export default CareersHero;
