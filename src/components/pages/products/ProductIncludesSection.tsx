import React from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";

const ProductIncludesSection = () => {
  const features = [
    {
      icon: "/images/icons/customization-icon.svg",
      title: "قابلیت سفارشی‌سازی",
      description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم",
    },
    {
      icon: "/images/icons/training-icon.svg",
      title: "آموزش استفاده از محصول",
      description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم",
    },
    {
      icon: "/images/icons/support-icon.svg",
      title: "پشتیبانی 7روز هفته 24 ساعته",
      description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم",
    },
  ];

  return (
    <section className="w-full py-16 md:py-20 lg:py-24">
      <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-4 2xl:px-0">
        {/* Container */}
        <div className="flex flex-col items-center gap-12 w-full">
          {/* Title */}
          <h2 className="w-full text-[28px] font-semibold leading-[44px] text-center text-primary-main">
            تمامی محصولات و پلن‌ها شامل
          </h2>

          {/* Specs Container */}
          <div className="flex flex-col md:flex-row items-center p-8 md:p-10 gap-10 w-full min-h-[190px] rounded-[20px] border border-[#D2D5DB] bg-white">
            {features.map((feature, index) => (
              <React.Fragment key={index}>
                {/* Feature Item */}
                <div className="flex flex-col items-start gap-4 w-full md:w-[392px] h-auto md:h-[126px]">
                  {/* Icon */}
                  <div className="relative w-8 h-8 text-secondary-main">
                    <Icon
                      icon="fluent:building-home-16-regular"
                      width="32"
                      height="32"
                    />
                  </div>

                  {/* Title & Description */}
                  <div className="flex flex-row justify-between items-center gap-5 w-full h-8">
                    <h4 className="text-xl font-semibold leading-8 text-right text-[#212936] flex-1">
                      {feature.title}
                    </h4>
                  </div>

                  <p className="w-full text-base font-normal leading-[30px] text-right text-[#212936]">
                    {feature.description}
                  </p>
                </div>

                {/* Vertical Line Separator (not shown after last item) */}
                {index < features.length - 1 && (
                  <div
                    className="hidden md:block w-[90px] h-0 border border-[#3F5580]"
                    style={{ transform: "rotate(90deg)" }}
                  ></div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductIncludesSection;
