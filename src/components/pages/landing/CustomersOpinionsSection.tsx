"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface Review {
  headline: string;
  text: string;
  organizationName: string;
  reviewerName: string;
  companyLogo: string;
}

const REVIEWS: Review[] = [
  {
    headline:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    text: "صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است.",
    organizationName: "نام سازمان",
    reviewerName: "نام فرد نظر دهنده",
    companyLogo: "/images/section/customers/company logo.png",
  },
  {
    headline:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    text: "صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است.",
    organizationName: "نام سازمان",
    reviewerName: "نام فرد نظر دهنده",
    companyLogo: "/images/section/customers/company logo (1).png",
  },
  {
    headline:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    text: "صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است.",
    organizationName: "نام سازمان",
    reviewerName: "نام فرد نظر دهنده",
    companyLogo: "/images/section/customers/company logo (2).png",
  },
  {
    headline:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    text: "صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است.",
    organizationName: "نام سازمان",
    reviewerName: "نام فرد نظر دهنده",
    companyLogo: "/images/section/customers/company logo (3).png",
  },
  {
    headline:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    text: "صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است.",
    organizationName: "نام سازمان",
    reviewerName: "نام فرد نظر دهنده",
    companyLogo: "/images/section/customers/company logo.png",
  },
  {
    headline:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    text: "صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است.",
    organizationName: "نام سازمان",
    reviewerName: "نام فرد نظر دهنده",
    companyLogo: "/images/section/customers/company logo (1).png",
  },
  {
    headline:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    text: "صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است.",
    organizationName: "نام سازمان",
    reviewerName: "نام فرد نظر دهنده",
    companyLogo: "/images/section/customers/company logo (2).png",
  },
  {
    headline:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    text: "صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است.",
    organizationName: "نام سازمان",
    reviewerName: "نام فرد نظر دهنده",
    companyLogo: "/images/section/customers/company logo (3).png",
  },
  {
    headline:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    text: "صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است.",
    organizationName: "نام سازمان",
    reviewerName: "نام فرد نظر دهنده",
    companyLogo: "/images/section/customers/company logo.png",
  },
];

export function CustomersOpinionsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(1416);

  // Calculate cards per view and container width based on screen size
  useEffect(() => {
    const updateLayout = () => {
      if (!containerRef.current) return;

      const width = window.innerWidth;
      let newCardsPerView;

      // Get actual container width from the ref
      const actualWidth = containerRef.current.offsetWidth;
      const newContainerWidth = actualWidth;

      if (width >= 1024) {
        newCardsPerView = 3; // Desktop: 3 cards
      } else if (width >= 768) {
        newCardsPerView = 2; // Tablet: 2 cards
      } else {
        newCardsPerView = 1; // Mobile: 1 card
      }

      // Reset index when cards per view changes
      if (newCardsPerView !== cardsPerView) {
        setCardsPerView(newCardsPerView);
        setCurrentIndex(0);
      }
      setContainerWidth(newContainerWidth);
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, [cardsPerView]);

  // Calculate max position
  const maxPosition = REVIEWS.length - cardsPerView;
  const totalDots = maxPosition + 1;

  // Calculate card width and gap
  const gap = cardsPerView === 3 ? 24 : 16;
  const totalGapWidth = gap * (cardsPerView - 1);
  const cardWidth = (containerWidth - totalGapWidth) / cardsPerView;
  const slideDistance = cardWidth + gap;

  // Auto-play
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= maxPosition) {
          return 0;
        }
        return prev + 1;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [maxPosition]);

  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section
      ref={ref}
      className={cn(
        "relative w-full py-10 md:py-20 scroll-animate",
        isVisible && "animate-slide-left-blur"
      )}
    >
      <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 md:gap-12">
          {/* Title Section */}
          <div className="flex flex-col justify-center items-center gap-3 md:gap-5 w-full">
            <h4 className="h4 text-center text-primary-main">نظرات مشتریان</h4>
            <p className="body-1 text-grey-800 text-center w-full">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
              ستون و سطرآنچنان که لازم است
            </p>
          </div>

          {/* Slider Section */}
          <div className="flex flex-col items-center gap-5 w-full">
            {/* Cards Container */}
            <div
              ref={containerRef}
              className="w-full overflow-hidden"
              dir="rtl"
            >
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  gap: `${gap}px`,
                  transform: `translateX(${currentIndex * slideDistance}px)`,
                }}
              >
                {REVIEWS.map((review, index) => (
                  <div
                    key={index}
                    className="shrink-0"
                    style={{ width: `${cardWidth}px` }}
                  >
                    <div
                      className="relative flex flex-col items-end gap-4 p-4 md:p-5 rounded-xl h-full bg-background-50"
                      style={{
                        border: "1px solid transparent",
                        backgroundImage: `
                        linear-gradient(var(--background-50), var(--background-50)),
                        conic-gradient(from var(--angle), #0F2A60, #EF7C00, #0F2A60)
                      `,
                        backgroundOrigin: "border-box",
                        backgroundClip: "padding-box, border-box",
                        animation: "border-spin 3s linear infinite",
                      }}
                    >
                      {/* Quote Icon */}
                      <div className="flex items-start w-full">
                        <Icon
                          icon="bxs:quote-left"
                          width={24}
                          height={24}
                          className="text-secondary-main shrink-0"
                        />
                      </div>

                      {/* Headline */}
                      <h5 className="h5 text-right w-full text-grey-700">
                        {review.headline}
                      </h5>

                      {/* Review Text */}
                      <p className="body-1 text-grey-700 text-justify w-full">
                        {review.text}
                      </p>

                      {/* Separator Line */}
                      <div className="w-full h-px bg-grey-300" />

                      {/* Customer Info */}
                      <div className="flex flex-row-reverse items-center justify-between gap-2 w-full">
                        {/* Company Logo */}
                        <div className="relative w-[61px] h-16 shrink-0">
                          <Image
                            src={review.companyLogo}
                            alt={review.organizationName}
                            fill
                            className="object-contain"
                          />
                        </div>

                        {/* User Name */}
                        <div className="flex flex-col items-end gap-0.5 flex-1">
                          <p className="body-4 text-grey-700 text-right">
                            {review.organizationName}
                          </p>
                          <p className="body-3 text-grey-700 text-right">
                            {review.reviewerName}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pagination Dots */}
            <div className="flex flex-row items-center gap-2">
              {Array.from({ length: totalDots }).map((_, dotIndex) => {
                const isActive = currentIndex === dotIndex;

                return (
                  <button
                    key={dotIndex}
                    onClick={() => setCurrentIndex(dotIndex)}
                    className={cn(
                      "transition-all duration-300 cursor-pointer",
                      isActive
                        ? "w-[21px] h-2 bg-secondary-main rounded"
                        : "w-2 h-2 bg-grey-300 rounded-full"
                    )}
                    aria-label={`Go to position ${dotIndex + 1}`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CustomersOpinionsSection;
