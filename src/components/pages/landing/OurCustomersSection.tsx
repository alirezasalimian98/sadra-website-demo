"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { CustomButton } from "@/components/custom-ui";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

interface Company {
  name: string;
  logo: string;
}

const COMPANIES: Company[] = [
  {
    name: "فولاد مبارکه اصفهان",
    logo: "/images/section/customers/company logo.png",
  },
  {
    name: "ذوب آهن اصفهان",
    logo: "/images/section/customers/company logo (1).png",
  },
  {
    name: "صنایع غذایی تحفه",
    logo: "/images/section/customers/company logo (2).png",
  },
  {
    name: "پارت الکتریک",
    logo: "/images/section/customers/company logo (3).png",
  },
];

export function OurCustomersSection() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section
      ref={ref}
      className={cn(
        "relative w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-4 py-10 md:py-20 scroll-animate",
        isVisible && "animate-slide-bottom-fade",
      )}
    >
      {/* Banner with Gradient Background */}
      <div className="relative w-full min-h-[500px] md:h-[696px] rounded-[40px] overflow-hidden">
        {/* Gradient Background */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            background: isDark
              ? "linear-gradient(283.17deg, #38BDF8 0.6%, #7DD3FC 100%)"
              : "linear-gradient(283.17deg, #0F2A60 0.6%, #375EAD 100%)",
          }}
        />

        {/* Content Container */}
        <div className="relative z-10 flex flex-col items-center h-full px-4 py-8 md:py-0">
          {/* Title Section */}
          <div className="flex flex-col items-center gap-4 md:gap-5 mt-8 md:mt-[60px] max-w-[948px] px-4">
            <h2 className="h1 text-white-main text-center">
              مورد اعتماد بیش از ۱۰۰ کسب و کار
            </h2>
            <p className="body-1 text-white-main text-center max-w-[948px]">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
              ستون و سطرآنچنان که لازم است
            </p>
          </div>

          {/* Auto-sliding Logo Rows */}
          <div className="relative w-full max-w-[1176px] mt-8 md:mt-12 lg:mt-16">
            {/* Top Row - Scrolling Left to Right */}
            <div className="relative w-full h-[112px] overflow-hidden mb-4 md:mb-6">
              <div className="flex items-center h-full animate-marquee-customers-left">
                {/* Duplicate companies multiple times for seamless loop */}
                {[...COMPANIES, ...COMPANIES, ...COMPANIES, ...COMPANIES].map(
                  (company, idx) => (
                    <div
                      key={`top-${idx}`}
                      className="flex flex-col items-center gap-1 shrink-0 mx-4 md:mx-8 min-w-[100px] md:min-w-[139px]"
                    >
                      <div className="relative w-16 h-16 md:w-20 md:h-20 shrink-0">
                        <Image
                          src={company.logo}
                          alt={company.name}
                          fill
                          className="object-contain"
                        />
                      </div>
                      <p className="body-2 text-white-main text-center whitespace-nowrap text-xs md:text-base">
                        {company.name}
                      </p>
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Bottom Row - Scrolling Right to Left */}
            <div className="relative w-full h-[112px] overflow-hidden">
              <div className="flex items-center h-full animate-marquee-customers-right">
                {/* Duplicate companies multiple times for seamless loop */}
                {[...COMPANIES, ...COMPANIES, ...COMPANIES, ...COMPANIES].map(
                  (company, idx) => (
                    <div
                      key={`bottom-${idx}`}
                      className="flex flex-col items-center gap-1 shrink-0 mx-4 md:mx-8 min-w-[100px] md:min-w-[139px]"
                    >
                      <div className="relative w-16 h-16 md:w-20 md:h-20 shrink-0">
                        <Image
                          src={company.logo}
                          alt={company.name}
                          fill
                          className="object-contain"
                        />
                      </div>
                      <p className="body-2 text-white-main text-center whitespace-nowrap text-xs md:text-base">
                        {company.name}
                      </p>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* Button */}
          <div className="mt-8 md:mt-12 lg:mt-16">
            <CustomButton
              variant="outline"
              size="md"
              className="border-white-main text-white-main hover:bg-white-main/10 w-full md:min-w-[221px] h-12 rounded-xl border-[1.5px]"
            >
              مشاهده همه کسب و کارها
            </CustomButton>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OurCustomersSection;
