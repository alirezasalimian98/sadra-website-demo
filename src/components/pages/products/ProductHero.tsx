"use client";

import Image from "next/image";
import { CustomButton } from "@/components/custom-ui";

interface ProductHeroProps {
  productName: string;
}

export function ProductHero({ productName }: ProductHeroProps) {
  return (
    <section
      className="relative w-full min-h-[400px] md:min-h-[500px] lg:h-[623px] overflow-hidden py-25 lg:py-0"
      style={{
        background: "linear-gradient(90deg, #2A92E5 0%, #0670C5 100%)",
      }}
    >
      <div className="relative z-10 w-full px-8 max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto h-full">
        <div className="flex flex-col lg:flex-row-reverse  items-center lg:items-start justify-between gap-8 lg:gap-12 h-full lg:pt-[252px] px-4 2xl:px-0">
          {/* Animated Chart Image - Left Side */}
          <div className="relative w-full max-w-[540px] h-[315px]  sm:h-[250px] lg:w-[540px] lg:h-[315px]   order-2 lg:order-1">
            <div
              className="relative w-full h-full rounded-lg"
              style={{
                filter: "drop-shadow(0px 0px 32px rgba(0, 0, 0, 0.24))",
              }}
            >
              <Image
                src="/images/product-page/product-hero-image.svg"
                alt="Product Chart Animation"
                fill
                className="object-contain lg:object-cover rounded-lg"
                priority
              />
            </div>
          </div>

          {/* Content - Right Side */}
          <div className="w-full lg:w-[696px] order-1 lg:order-2">
            <div className="flex flex-col items-start gap-6 lg:gap-10">
              {/* Title Section */}
              <div className="flex flex-col items-start gap-3 lg:gap-5 w-full">
                {/* Label - Body 3 */}
                <p className="text-sm leading-6 text-gray-100 text-right w-full">
                  نام محصول
                </p>

                {/* Main Heading - H2 */}
                <h1 className="text-2xl sm:text-3xl lg:text-[28px] font-semibold leading-tight lg:leading-[44px] text-gray-50 text-right w-full">
                  جمله مشخصه برای محصول
                </h1>

                {/* Description - Body 1 */}
                <p className="text-sm sm:text-base lg:text-base text-gray-50 text-right w-full leading-relaxed lg:leading-[30px]">
                  لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                  استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و
                  مجله در ستون و سطرآنچنان که لازم است
                </p>

                {/* Secondary Description - Body 1 */}
                <div className="flex flex-row justify-start items-center w-full">
                  <p className="text-sm sm:text-base lg:text-base text-gray-50 text-right leading-relaxed lg:leading-[30px]">
                    لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و
                    با استفاده از طراحان گرافیک است.
                  </p>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-4 lg:gap-5 w-full sm:w-auto">
                {/* Primary Button - Orange */}
                <CustomButton size="lg" variant="secondaryFilled">
                  درخواست دمو رایگان{" "}
                </CustomButton>
                {/* Outline Button - Secondary */}
                <CustomButton
                  variant="outlineLight"
                  size="lg"
                  className="h-12 px-5 py-[14px] border-[1.5px] border-white rounded-xl text-white hover:bg-white/10 transition-colors w-full sm:w-auto text-sm font-medium"
                >
                  مشاهده قیمت محصولات{" "}
                </CustomButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
