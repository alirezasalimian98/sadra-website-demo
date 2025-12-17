"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { CustomButton } from "@/components/custom-ui";

const ProductVideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const features = ["ویژگی مشخصه اول", "ویژگی مشخصه دوم", "ویژگی مشخصه سوم"];

  const handlePlayVideo = () => {
    setIsPlaying(true);
    // You can add video play logic here when you add the actual video
  };

  return (
    <section className="w-full py-16 md:py-20 lg:py-24">
      <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-4 2xl:px-0">
        {/* Container */}
        <div className="flex flex-col lg:flex-row-reverse items-start gap-8 lg:gap-12 w-full">
          {/* Video Section - Left Side */}
          <div
            className="relative w-full lg:w-[686px] h-[400px] lg:h-[505px] rounded-tr-[40px] rounded-br-[40px] rounded-tl-sm rounded-bl-[40px] overflow-hidden order-2 lg:order-1"
            style={{
              background: "linear-gradient(180deg, #2A92E5 0%, #0670C5 100%)",
            }}
          >
            {/* Video Thumbnail/Player */}
            <div className="absolute w-[590px] h-[295px] left-12 top-[105px]">
              {/* Placeholder for video - replace with actual video element */}
              <div
                className="w-full h-full bg-gray-300 rounded-lg relative"
                style={{ filter: "blur(0.5px)" }}
              >
                {/* Video thumbnail image will go here */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-lg">
                  <span className="text-white/50 text-sm">Video Thumbnail</span>
                </div>
              </div>

              {/* Play Button Overlay */}
              {!isPlaying && (
                <Icon
                  icon="icon-park-solid:play"
                  width={80}
                  height={80}
                  className="text-secondary-main absolute left-1/2 top-1/2 -translate-x-1/2 
                  -translate-y-1/2 w-20 h-20 flex items-center justify-center rounded-full hover:scale-110 transition-transform"
                  onClick={() => {}}
                />
              )}
            </div>
          </div>

          {/* Content Section - Right Side */}
          <div className="flex flex-col items-start gap-10 w-full lg:w-[696px] order-1 lg:order-2">
            {/* Title Section */}
            <div className="flex flex-col items-start gap-5 w-full">
              {/* Label */}
              <p className="w-full text-sm font-normal leading-6 text-right text-grey-600">
                معرفی نرم‌افزار صدرا
              </p>

              {/* Heading */}
              <h2 className="w-full text-[28px] font-semibold leading-[44px] text-right text-primary-main">
                سامانه صدرا چطور به کسب و کار شما کمک میکنه؟
              </h2>

              {/* Description */}
              <p className="w-full text-base font-normal leading-[30px] text-right text-grey-800">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله
                در ستون و سطرآنچنان که لازم است.
              </p>

              {/* Features List */}
              <div className="flex flex-col items-start gap-2.5 w-full">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex flex-row-reverse justify-end items-center gap-2 w-full h-[30px]"
                  >
                    <p className="text-base font-normal leading-[30px] text-right text-grey-800 flex-1">
                      {feature}
                    </p>
                    <Icon
                      icon="hugeicons:checkmark-circle-02"
                      width={24}
                      height={24}
                      className="text-secondary-main flex-shrink-0"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-row-reverse items-start gap-5">
              {/* Outline Button */}
              <CustomButton variant="outline" size="lg">
                مشاهده همه منابع آموزشی{" "}
              </CustomButton>

              {/* Primary Button */}
              <CustomButton
                size="lg"
                className="h-12 px-5 py-3.5 rounded-xl text-white hover:opacity-90 transition-opacity"
                style={{ background: "#EF7C00" }}
              >
                درخواست دمو رایگان{" "}
              </CustomButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductVideoSection;
