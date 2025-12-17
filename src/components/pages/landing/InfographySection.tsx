"use client";

import Image from "next/image";
import { CustomButton } from "@/components/custom-ui";
import { useTheme } from "next-themes";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";
import { useParallaxLayers } from "@/hooks/useParallaxLayers";
import { useParallaxEnterStop } from "@/hooks/useParallaxEnterStop";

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
  // const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const { container, floating } = useParallaxLayers({
    container: { strength: 200, maxOffset: 100 }, // slower
    floating: { strength: 500, maxOffset: 200 }, // faster
    // container: { strength: 40, maxOffset: 30 }, // slower
    // floating: { strength: 120, maxOffset: 70 }, // faster
  });
  const { ref: floatingEnterRef } = useParallaxEnterStop({
    from: 400, // start more bottom (try 420–700)
    ease: 0.2, // slower + smoother (try 0.02–0.06)
    startAtVH: 0.995, // start very near bottom
    endAtVH: 0.45, // when it should be basically settled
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
        className="relative w-full min-h-[468px] md:h-[468px] rounded-[40px] overflow-visible"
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

        {/* Left Side - Floating Data Box (Overlapping the banner) */}
        <div
          ref={floatingEnterRef}
          className="absolute left-4 md:left-8 lg:left-[120px] 
        -top-[134px] w-[90%] sm:w-[400px] md:w-[454px] max-w-[454px] 
        h-[520px] bg-white-main dark:bg-[#0F172A] rounded-[20px] 
        shadow-[0px_2px_6px_rgba(0,0,0,0.32)] p-6 z-20 border border-primary-main"
        >
          <div className="flex flex-col items-center gap-4 w-full">
            {DATA_POINTS.map((point, index) => (
              <div key={index} className="flex flex-col items-center w-full">
                <div className="flex flex-col items-center gap-0 w-full">
                  {/* Value */}
                  <div className="w-full h-[61px] flex items-end justify-center">
                    <p className="h1 text-grey-700  text-center leading-[59px]">
                      {point.value}
                    </p>
                  </div>
                  {/* Label */}
                  <div className="w-full h-[33px] flex items-center justify-center">
                    <p className="h4 text-grey-700  text-center">
                      {point.label}
                    </p>
                  </div>
                </div>
                {/* Separator Line (except for last item) */}
                {index < DATA_POINTS.length - 1 && (
                  <div className="w-full h-px bg-grey-400 dark:bg-grey-600 mt-4" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content Container - Right Side */}
        <div
          className="relative z-10 flex flex-col items-start justify-center h-full
         px-4 md:px-6 lg:px-12 py-8 lg:py-0 min-h-[468px]"
        >
          {/* About Content */}
          <div className="flex flex-col items-start gap-6 w-full lg:w-[560px] ">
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
