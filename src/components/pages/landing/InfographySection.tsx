"use client";

import Image from "next/image";
import { CustomButton } from "@/components/custom-ui";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { useResponsiveParallaxLayers } from "@/hooks/useResponsiveParallaxLayers";
import { useResponsiveParallaxEnterStop } from "@/hooks/useResponsiveParallaxEnterStop";

interface DataPoint {
  value: string;
  label: string;
}

const DATA_POINTS: DataPoint[] = [
  {
    value: "+ ۲۵",
    label: "سال خدمت رسانی",
  },
  {
    value: "+ ۱۰۰۰",
    label: "مشتری در سراسر کشور",
  },
  {
    value: "+ ۱۰۰",
    label: "محصول کاربردی",
  },
  {
    value: "%۹۸/۷",
    label: "نرخ رضایت مشتریان",
  },
];

const DESCRIPTION =
  "گروه مهندسی نرم افزاری صدرا افزار در سال 1386 تاسیس و از ابتدا با بهره گیری از کارشناسان و مهندسان نرم افزاری مجرب و متخصص و با استفاده از جدیدترین متد برنامه نویسی روز در حوزه ارائه نرم افزارهای تخصصی و یکپارچه مالی، تولیدی برای کلیه صنوف ، ضمن رعایت سادگی در نرم افزار، سرعت بسیار بالا، به روز بودن نرم افزار متناسب با تغییرات آن صنف با ارائه خدمات پشتیبانی تخصصی و آنلاین توسط کارشناسان فنی این شرکت،  به خدمتگذاری و رضایتمندی بیش از 1000مشتری فعال فقط در صنف فولاد مفتخر میباشد.";

export function InfographySection() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  // Use parallax layers on 2xl+, fade-in on smaller screens
  const { container } = useResponsiveParallaxLayers({
    parallax: {
      strength: 200,
      floatStrength: 500,
    },
    fadeIn: {
      threshold: 0.1,
      duration: 800,
      containerDelay: 0,
      floatingDelay: 200,
    },
  });

  // Use enter/stop parallax on 2xl+, simple fade-in on smaller screens
  const { ref: floatingEnterRef } = useResponsiveParallaxEnterStop({
    parallax: {
      from: 400,
      ease: 0.2,
      startAtVH: 0.995,
      endAtVH: 0.45,
    },
    fadeIn: {
      threshold: 0.2,
      duration: 1000,
      delay: 400,
      startY: 80,
    },
  });

  return (
    <section
      // ref={ref}
      className={cn(
        `relative w-full max-w-[390px] sm:max-w-xl 
        md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-4 py-10 md:py-20 mt-[340px]`
        // isVisible && "animate-fade-slide-scale"
      )}
    >
      {/* Main Banner Container */}
      <div
        ref={container}
        className="relative w-full 
        min-h-[800px]
        sm:min-h-[650px]
        md:min-h-[600px]
        lg:min-h-[600px]
        xl:min-h-[468px] xl:h-[468px]
        rounded-[40px] overflow-visible"
      >
        {/* Gradient Background */}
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

        {/* Left Side - Floating Data Box */}
        <div
          ref={floatingEnterRef}
          className="absolute 
          left-4 top-8 max-sm:-top-[250px]
          sm:left-8 sm:-top-[250px]
          md:left-[60px] md:-top-[130px]
          2xl:left-[120px] xl:-top-[134px]
          w-[calc(100%-2rem)]
          sm:w-[calc(100%-4rem)]
          md:w-[776px]
          xl:w-[90%] xl:max-w-[454px]
          h-auto
          md:h-[276px]
          xl:h-[520px]
          bg-white-main dark:bg-[#0F172A] rounded-[20px] 
          shadow-[0px_2px_6px_rgba(0,0,0,0.32)] 
          p-4 sm:p-6 md:p-6
          z-20 
          xl:border xl:border-primary-main"
        >
          {/* Data container - 2x2 grid below xl, vertical stack on xl+ */}
          <div
            className="flex flex-col md:flex-row md:flex-wrap justify-center items-start content-center 
          gap-4 md:gap-y-10 md:gap-x-4 
          xl:flex-col xl:gap-4
          w-full relative isolate"
          >
            {DATA_POINTS.map((point, index) => (
              <div
                key={index}
                className="flex flex-col items-center 
                w-full 
                md:w-[356px] md:min-w-[300px] md:flex-1
                xl:w-full
                relative"
                style={{ order: index, zIndex: index }}
              >
                {/* Value */}
                <div className="w-full h-[61px] flex items-end justify-center">
                  <p className="text-[36px] font-semibold leading-[59px] text-grey-700 text-center">
                    {point.value}
                  </p>
                </div>
                {/* Label */}
                <div className="w-full h-[33px] flex items-center justify-center">
                  <p className="text-[20px] font-medium leading-[32px] text-grey-700 text-center">
                    {point.label}
                  </p>
                </div>

                {/* Mobile separator (vertical stack on mobile and xl+) */}
                {index < DATA_POINTS.length - 1 && (
                  <div className="w-full h-px bg-grey-400 dark:bg-grey-600 mt-4 md:hidden xl:block" />
                )}
              </div>
            ))}

            {/* Vertical separator line between columns (md to lg only, not xl+) */}
            <div
              className="hidden md:block xl:hidden absolute left-1/2 top-0 bottom-0 w-px h-[228px] bg-grey-400"
              style={{ transform: "translateX(-50%)" }}
            />

            {/* Horizontal separator line between rows (md to lg only, not xl+) */}
            <div
              className="hidden md:block xl:hidden absolute left-0 right-0 top-1/2 h-px bg-grey-400"
              style={{ transform: "translateY(-50%)" }}
            />
          </div>
        </div>

        {/* Content Container - Right Side */}
        <div
          className="relative z-10 flex flex-col items-start justify-center h-full
          px-4 pt-[270px]
          sm:pt-[230px] sm:px-6
          md:pt-[320px] md:px-8
          lg:pt-[157px] lg:px-10
          xl:pt-0 xl:px-12 xl:py-0
          min-h-[468px]"
        >
          {/* About Content */}
          <div className="flex flex-col items-start gap-6 w-full lg:w-full xl:max-w-[560px]">
            {/* Title */}
            <div className="flex flex-col items-center gap-1 w-[151px]">
              <h1 className="h1 text-white-main dark:text-[#0F172A] text-center">
                صدار افزار
              </h1>
            </div>

            {/* Description */}
            <div className="flex flex-col items-start gap-5 w-full">
              <p className="body-2 text-white-main dark:text-[#0F172A] text-justify leading-[30px]">
                {DESCRIPTION}
              </p>
            </div>

            {/* Button - Aligned to start (right in RTL) */}
            <div className="flex items-start w-full">
              <CustomButton
                variant="outlineLight"
                size="md"
                className="dark:border-[#0F172A]
                 text-white-main dark:text-[#0F172A] hover:bg-white-main/10 
                 w-[151px] h-12 rounded-xl border-[1.5px]"
              >
                مشاهده بیشتر
              </CustomButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InfographySection;
