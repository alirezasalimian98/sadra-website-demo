import { cn } from "@/lib";
import Image from "next/image";
import React from "react";

export default function BlogHero() {
  return (
    // <section className="relative flex w-full items-center justify-center bg-gradient-to-b from-primary-50 to-background-50 py-16 md:py-40">
    //   <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] px-2 sm:px-4 md:px-6 lg:px-8">
    //     <div className="flex flex-col items-center gap-6 text-center">
    //       {/* Title */}
    //       <h1 className="font-noora text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-grey-900">
    //         وبلاگ صدرا افزار
    //       </h1>

    //       {/* Description */}
    //       <p className="font-noora text-base md:text-lg lg:text-xl font-normal leading-relaxed text-grey-700 max-w-3xl">
    //         آخرین مقالات، اخبار و آموزش‌های تخصصی در حوزه نرم‌افزارهای مدیریت
    //         کسب‌وکار
    //       </p>
    //     </div>
    //   </div>
    // </section>
    <section
      className={cn(
        "hero-rtl relative isolate min-h-[528px] flex items-center justify-center overflow-hidden text-white "
      )}
      style={{
        background: "linear-gradient(274.3deg, #0F2A60 0%, #375EAD 100%)",
      }}
    >
      {/* Background vector placeholder - replace with your real SVG later */}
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

      {/* Content Container - Matches Navbar Width */}
      <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] px-2 sm:px-4 md:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 text-center">
          {/* Title */}
          <h1 className="font-noora text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white">
            وبلاگ صدرا افزار
          </h1>

          {/* Description */}
          <p className="font-noora text-base md:text-lg lg:text-xl font-normal leading-relaxed text-white max-w-3xl">
            آخرین مقالات، اخبار و آموزش‌های تخصصی در حوزه نرم‌افزارهای مدیریت
            کسب‌وکار
          </p>
        </div>
      </div>
    </section>
  );
}
