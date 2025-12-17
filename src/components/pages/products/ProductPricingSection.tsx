"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { CustomButton } from "@/components/custom-ui";
import { cn } from "@/lib";
import { useTheme } from "next-themes";

const ProductPricingSection = () => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "yearly",
  );
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const pricingPlans = [
    {
      title: "حسابداری محض",
      tabLabel: "حسابداری محض",
      price: "2,000,000",
      priceStart: "2,000,000",
      priceEnd: "9,000,000",
      buttonText: "شروع استفاده رایگان",
      features: [
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
      ],
      highlighted: false,
    },
    {
      title: "حسابداری محض",
      tabLabel: "حسابداری محض",
      price: "2,000,000",
      priceStart: "2,000,000",
      priceEnd: "9,000,000",
      buttonText: "شروع استفاده رایگان",
      features: [
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
      ],
      highlighted: false,
    },
    {
      title: "حسابداری محض",
      tabLabel: "حسابداری محض",
      price: "2,000,000",
      priceStart: "2,000,000",
      priceEnd: "9,000,000",
      buttonText: "شروع استفاده رایگان",
      features: [
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
      ],
      highlighted: false,
    },
    {
      title: "حسابداری محض",
      tabLabel: "حسابداری محض",
      price: "2,000,000",
      priceStart: "2,000,000",
      priceEnd: "9,000,000",
      buttonText: "شروع استفاده رایگان",
      features: [
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
        "تماس با مشاوران ما",
      ],
      highlighted: true,
    },
  ];

  const [activeTab, setActiveTab] = useState(0);

  const activePlan = pricingPlans[activeTab];

  const comparisonFeatures = Array(9).fill("تماس با مشاوران ما");

  return (
    <section className="relative w-full py-30 md:py-20 lg:py-50 h-[1716px] ">
      {/* Background Image */}
      {/* <Image
        src="/images/product-page/productpage-products-section-bg.svg"
        alt=""
        fill
        className="object-cover"
        priority
      /> */}
      {/* Light Mode Background SVG */}
      {!isDark && (
        <Image
          src="/images/product-page/productpage-products-section-bg.svg"
          alt=""
          fill
          className="object-cover"
          priority
        />
      )}

      {/* Dark Mode Background SVG */}
      {isDark && (
        <Image
          src="/images/product-page/productpage-products-section-bg-dark.svg"
          alt=""
          fill
          className="object-cover"
          priority
        />
      )}

      {/* Content */}
      <div className="relative w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-4 2xl:px-0">
        <div className="flex flex-col items-start gap-[60px] w-full">
          {/* Title Section */}
          <div className="flex flex-col items-end gap-5 w-full">
            <p className="w-full text-sm font-normal leading-6 text-right text-grey-600">
              خرید محصولات
            </p>
            <h2 className="w-full text-[28px] font-semibold leading-[44px] text-right text-grey-800">
              محصولات
            </h2>
            <p className="w-full text-base font-normal leading-[30px] text-justify text-grey-800">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
              ستون و سطرآنچنان که لازم است. لورم ایپسوم متن ساختگی با تولید
              سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.
            </p>
          </div>

          {/* Plans Container - Only visible on XL+ */}
          <div className="hidden 2xl:flex flex-col justify-center items-start gap-10 w-full">
            {/* Pricing Cards Grid */}
            <div className="flex flex-row-reverse items-stretch flex-wrap content-start gap-x-10 gap-y-6 w-full">
              {pricingPlans.map((plan, index) => (
                <div
                  key={index}
                  className={`flex flex-col items-start p-9 gap-10 w-full min-w-[300px] max-w-[336px] flex-1 rounded-[20px] ${
                    plan.highlighted
                      ? "relative"
                      : "bg-white-main border border-grey-300"
                  }`}
                >
                  {plan.highlighted && (
                    <>
                      {/* Gradient Border Container */}
                      <div
                        className="absolute -left-1 -right-1 -bottom-1 z-0 rounded-[22px]"
                        style={{
                          top: "-19px",
                          background:
                            "linear-gradient(180deg, #3DADFF 0%, #034677 100%)",
                        }}
                      />
                      {/* White Background */}
                      <div
                        className="absolute left-1 right-1 bottom-1 bg-white-main rounded-[20px] z-[1]"
                        style={{
                          top: "19px",
                        }}
                      />
                    </>
                  )}

                  {/* Content - must have relative z-index to appear above backgrounds */}
                  <div
                    className={`flex flex-col items-start gap-6 w-full ${plan.highlighted ? "relative z-10" : ""}`}
                  >
                    <div className="flex justify-center items-center gap-1 w-full h-8">
                      <h4 className="text-xl font-semibold leading-8 text-center text-grey-800">
                        {plan.title}
                      </h4>
                    </div>
                    <div className="flex justify-center items-center gap-1 w-full h-11">
                      <span className="text-xs font-medium leading-4 text-right text-grey-600">
                        تومان
                      </span>
                      <span className="text-[28px] font-semibold leading-[44px] text-center text-grey-800">
                        {plan.price}
                      </span>
                    </div>
                  </div>

                  <CustomButton
                    variant={plan.highlighted ? "clear" : "outline"}
                    size="lg"
                    className={`w-full h-12 px-5 py-3.5 rounded-xl ${
                      plan.highlighted
                        ? "text-white hover:opacity-90 relative z-10 bg-secondary-main"
                        : "border-[1.5px] border-primary-800 text-primary-800 hover:bg-primary-800 hover:text-white"
                    }`}
                  >
                    {plan.buttonText}
                  </CustomButton>

                  <div
                    className={`flex flex-col items-end gap-4 w-full flex-grow ${plan.highlighted ? "relative z-10" : ""}`}
                  >
                    {plan.features.map((feature, fIndex) => (
                      <div
                        key={fIndex}
                        className="flex justify-end items-center gap-1.5 w-full h-6"
                      >
                        <div className="flex justify-center items-center w-[121px] h-6">
                          <span className="text-sm font-normal leading-6 text-center text-grey-600">
                            {feature}
                          </span>
                        </div>
                        <Icon
                          icon="material-symbols:done-rounded"
                          width={16}
                          height={16}
                          className="text-success-500 flex-shrink-0"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Comparison Card */}
            <div className="flex flex-row-reverse items-start p-9 gap-10 w-full min-h-[276px] bg-white-main border border-grey-300 rounded-xl">
              <div className="flex flex-col justify-between items-start gap-10 w-[664px]">
                <p className="w-full text-sm font-normal leading-6 text-right text-grey-700">
                  لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                  استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و
                  مجله در ستون و سطرآنچنان که لازم است.
                </p>
                <div className="w-full h-px bg-grey-300 rotate-180"></div>
                <div className="flex flex-row flex-wrap justify-end items-start content-end gap-4 w-full">
                  {comparisonFeatures.map((text, index) => (
                    <div
                      key={index}
                      className="flex flex-row-reverse justify-end items-center gap-1.5 min-w-[200px] flex-1 h-6"
                    >
                      <div className="flex justify-center items-center w-[121px] h-6">
                        <span className="text-sm font-normal leading-6 text-center text-grey-600">
                          {text}
                        </span>
                      </div>
                      <Icon
                        icon="material-symbols:done-rounded"
                        width={16}
                        height={16}
                        className="text-success-500"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-start gap-10 w-[664px]">
                <div className="flex flex-col items-start gap-6 w-full">
                  <div className="flex justify-start items-center gap-1 w-full h-8">
                    <h4 className="text-xl font-semibold leading-8 text-grey-800">
                      مقایسه پلن‌ها
                    </h4>
                  </div>
                  <p className="w-full text-sm font-normal leading-6 text-right text-grey-700">
                    لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و
                    با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه
                    و مجله در ستون و سطرآنچنان که لازم است.
                  </p>
                </div>
                <CustomButton
                  variant="outline"
                  size="lg"
                  className="w-[193px] h-12 px-5 py-3.5 border-[1.5px] border-primary-800 rounded-xl text-primary-800 hover:bg-primary-800 hover:text-white"
                >
                  مشاهده جزئیات بیشتر
                </CustomButton>
              </div>
            </div>
          </div>

          {/* Mobile/Tablet View Placeholder */}
          <div className="2xl:hidden w-full text-center text-gray-600 py-10">
            {/* Plans Container - Tabs Layout for smaller screens (< xl) */}
            <div className="flex flex-col justify-center items-center gap-12 w-full 2xl:hidden">
              {/* Tab Navigation */}
              <div className="flex flex-wrap items-center justify-end gap-6 w-full overflow-x-auto scrollbar-hide">
                {pricingPlans.map((plan, index) => (
                  // <button
                  //   key={index}
                  //   onClick={() => setActiveTab(index)}
                  //   className={cn(
                  //     "flex flex-row justify-center items-center px-5 py-4 gap-2.5 rounded-xl transition-all duration-300 flex-1 min-w-[240px] h-14",
                  //     activeTab === index
                  //       ? "btn-feature-gradient text-white"
                  //       : "bg-transparent border border-grey-300 text-grey-700 hover:border-primary-main hover:text-primary-main"
                  //   )}
                  // >
                  //   <span className="text-lg font-medium leading-6 text-center whitespace-nowrap">
                  //     {plan.tabLabel}
                  //   </span>
                  // </button>
                  <CustomButton
                    variant="primaryFilled"
                    size="gi"
                    key={index}
                    onClick={() => setActiveTab(index)}
                    className={cn(
                      "flex flex-row justify-center items-center px-5 py-4 gap-2.5 rounded-xl transition-all duration-300 flex-1 ",
                      activeTab === index
                        ? "btn-feature-gradient text-white"
                        : "bg-transparent border border-grey-300 text-grey-700 hover:border-primary-main hover:text-primary-main",
                    )}
                  >
                    {plan.tabLabel}
                  </CustomButton>
                ))}
              </div>

              {/* Active Plan Card with Animation */}
              <div className="w-full relative">
                <div
                  key={activeTab}
                  className="flex flex-col items-start p-9 md:p-10 gap-10 w-full bg-white border border-grey-300 rounded-[20px] animate-fade-slide-scale"
                >
                  {/* Top Section */}
                  <div className="flex flex-col justify-center items-center gap-6 w-full">
                    <div className="flex justify-center items-center gap-1 w-full">
                      <h3 className="text-2xl font-semibold leading-[38px] text-center text-grey-800">
                        {activePlan.title}
                      </h3>
                    </div>
                    <div className="flex justify-center items-center gap-1 w-full">
                      <span className="text-[28px] font-semibold leading-[44px] text-center text-grey-800">
                        {activePlan.price}
                      </span>
                      <span className="text-xs font-medium leading-4 text-right text-grey-600">
                        تومان
                      </span>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="flex flex-col items-center gap-4 w-full">
                    {activePlan.features.map((feature, fIndex) => (
                      <div
                        key={fIndex}
                        className="flex justify-between items-center gap-1.5 w-full h-7"
                        style={{
                          animation: `slideInRight 0.4s ease-out ${fIndex * 0.05}s both`,
                        }}
                      >
                        <div className="flex justify-start items-start flex-1">
                          <span className="text-sm font-normal leading-6 text-center text-grey-700">
                            {feature}
                          </span>
                        </div>
                        <Icon
                          icon="hugeicons:checkmark-circle-02"
                          width={28}
                          height={28}
                          className="text-success-400 flex-shrink-0"
                        />
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <CustomButton
                    variant="outline"
                    size="lg"
                    className="w-full h-12 px-5 py-3.5 border-[1.5px] border-primary-800 rounded-xl text-primary-800 hover:bg-primary-800 hover:text-white transition-all duration-300"
                  >
                    {activePlan.buttonText}
                  </CustomButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Custom Animations */}
      <style jsx>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default ProductPricingSection;
