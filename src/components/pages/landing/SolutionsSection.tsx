"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { CustomButton } from "@/components/custom-ui";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface Solution {
  id: string;
  title: string;
  features: string[];
}

const SOLUTIONS: Solution[] = [
  {
    id: "merchants",
    title: "بازارگانان حقیقی و حقوقی",
    features: [
      "لورم ایپسوم متن ساختگی با تولید سادگی",
      "لورم ایپسوم متن ساختگی با تولید سادگی",
      "لورم ایپسوم متن ساختگی با تولید سادگی",
    ],
  },
  {
    id: "sme",
    title: "کسب و کارهای کوچک و متوسط (SME)",
    features: [
      "لورم ایپسوم متن ساختگی با تولید سادگی",
      "لورم ایپسوم متن ساختگی با تولید سادگی",
      "لورم ایپسوم متن ساختگی با تولید سادگی",
    ],
  },
  {
    id: "manufacturing",
    title: "شرکت‌های تولیدی و کارگاهی",
    features: [
      "لورم ایپسوم متن ساختگی با تولید سادگی",
      "لورم ایپسوم متن ساختگی با تولید سادگی",
      "لورم ایپسوم متن ساختگی با تولید سادگی",
    ],
  },
  {
    id: "entrepreneurs",
    title: "بنگاه داران",
    features: [
      "لورم ایپسوم متن ساختگی با تولید سادگی",
      "لورم ایپسوم متن ساختگی با تولید سادگی",
      "لورم ایپسوم متن ساختگی با تولید سادگی",
    ],
  },
  {
    id: "automation",
    title: "هوشمند سازی صنایع",
    features: [
      "لورم ایپسوم متن ساختگی با تولید سادگی",
      "لورم ایپسوم متن ساختگی با تولید سادگی",
      "لورم ایپسوم متن ساختگی با تولید سادگی",
    ],
  },
  {
    id: "steel",
    title: "صنایع فولادی",
    features: [
      "لورم ایپسوم متن ساختگی با تولید سادگی",
      "لورم ایپسوم متن ساختگی با تولید سادگی",
      "لورم ایپسوم متن ساختگی با تولید سادگی",
    ],
  },
  {
    id: "retail",
    title: "خرده فروشی و زنجیره‌ای",
    features: [
      "لورم ایپسوم متن ساختگی با تولید سادگی",
      "لورم ایپسوم متن ساختگی با تولید سادگی",
      "لورم ایپسوم متن ساختگی با تولید سادگی",
    ],
  },
  {
    id: "logistics",
    title: "حمل و نقل و لجستیک",
    features: [
      "لورم ایپسوم متن ساختگی با تولید سادگی",
      "لورم ایپسوم متن ساختگی با تولید سادگی",
      "لورم ایپسوم متن ساختگی با تولید سادگی",
    ],
  },
];

export function SolutionsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridContainerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const scrollEndTimerRef = useRef<NodeJS.Timeout | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);

  // Check screen size and container width
  useEffect(() => {
    const checkScreen = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);

      if (mobile && carouselRef.current) {
        const width = carouselRef.current.offsetWidth;
        setContainerWidth(width);
      }
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  // Calculate card width including gap
  const cardWidth = containerWidth;
  const gap = 16; // gap-4 = 16px
  const slideDistance = cardWidth + gap;

  // Scroll hijacking for desktop
  useEffect(() => {
    const section = sectionRef.current;
    const gridContainer = gridContainerRef.current;
    if (!section || !gridContainer || isMobile) return;

    const handleWheel = (e: WheelEvent) => {
      const sectionRect = section.getBoundingClientRect();
      const isInViewport =
        sectionRect.top <= 0 && sectionRect.bottom >= window.innerHeight;

      if (!isInViewport) return;

      const delta = e.deltaY;
      const currentScroll = gridContainer.scrollTop;
      const maxScroll = gridContainer.scrollHeight - gridContainer.clientHeight;

      const scrollingDown = delta > 0;
      const scrollingUp = delta < 0;
      const atTop = currentScroll <= 1;
      const atBottom = currentScroll >= maxScroll - 1;

      if ((scrollingDown && !atBottom) || (scrollingUp && !atTop)) {
        e.preventDefault();
        gridContainer.scrollTop += delta * 0.5;

        if (scrollEndTimerRef.current) {
          clearTimeout(scrollEndTimerRef.current);
        }

        scrollEndTimerRef.current = setTimeout(() => {}, 150);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            section.addEventListener("wheel", handleWheel, { passive: false });
          } else {
            section.removeEventListener("wheel", handleWheel);
          }
        });
      },
      {
        threshold: [0, 0.1, 0.5, 0.9, 1],
        rootMargin: "0px",
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      section.removeEventListener("wheel", handleWheel);
      if (scrollEndTimerRef.current) {
        clearTimeout(scrollEndTimerRef.current);
      }
    };
  }, [isMobile]);

  const { ref: animationRef, isVisible } = useScrollAnimation({
    threshold: 0.1,
  });

  return (
    <section
      ref={(el) => {
        if (sectionRef) sectionRef.current = el;
        animationRef(el);
      }}
      className={cn(
        "relative w-full py-16 md:py-20 lg:py-24 scroll-animate",
        isVisible && "animate-slide-left-blur"
      )}
    >
      <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-start">
          {/* Right Side - Title and CTA */}
          <div className="flex flex-col items-end gap-10 w-full lg:w-[455px] flex-shrink-0">
            {/* Title Section */}
            <div className="flex flex-col items-end gap-5 w-full">
              <p className="body-3 text-grey-600 text-right w-full">راهکارها</p>
              <h2 className="h2 text-right w-full">
                راهکارهایی کامل، منسجم و ساخته شده برای توسعه کسب و کار شما
              </h2>
              <p className="body-1 text-grey-800 text-right w-full">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله
                در ستون و سطرآنچنان که لازم است
              </p>
            </div>

            {/* Buttons Section */}
            <div className="flex flex-col items-end gap-4 w-full">
              <p className="body-1 text-grey-800 text-right w-full">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                استفاده از طراحان گرافیک است.
              </p>
              <div className="flex flex-col sm:flex-row-reverse items-center justify-center sm:justify-end gap-4 w-full">
                <CustomButton
                  variant="outline"
                  size="md"
                  className="h-[48px] px-5 py-3.5 rounded-xl border-[1.5px] border-primary-800 w-full sm:w-auto"
                >
                  <span className="btn-text-md text-primary-800">
                    مشاوره رایگان با کارشناسان ما
                  </span>
                </CustomButton>
                <CustomButton
                  variant="secondaryFilled"
                  size="md"
                  className="h-[48px] px-5 py-3.5 rounded-xl w-full sm:w-auto"
                >
                  <span className="btn-text-md text-white">
                    مشاهده دمو رایگان
                  </span>
                </CustomButton>
              </div>
            </div>
          </div>

          {/* Left Side - Solutions Grid/Carousel */}
          <div className="flex-1 w-full">
            {/* Mobile Carousel (< md) */}
            <div className="md:hidden">
              <div ref={carouselRef} className="overflow-hidden">
                <div
                  className="flex gap-4 transition-transform duration-500 ease-in-out"
                  style={{
                    transform: `translateX(${currentIndex * slideDistance}px)`,
                  }}
                >
                  {SOLUTIONS.map((solution) => (
                    <div
                      key={solution.id}
                      className="flex-shrink-0"
                      style={{ width: `${cardWidth}px` }}
                    >
                      <Card
                        className={cn(
                          "flex flex-col items-end gap-4 p-6",
                          "border border-grey-300 rounded-xl",
                          "bg-white-main dark:bg-transparent shadow-sm h-full"
                        )}
                      >
                        <CardHeader className="flex flex-row-reverse items-center justify-end gap-4 w-full p-0">
                          <h5 className="h5 text-grey-800 text-right flex-1">
                            {solution.title}
                          </h5>
                          <div className="w-10 h-10 shrink-0 flex items-center justify-center">
                            <Icon
                              icon="hugeicons:rocket-02"
                              width={40}
                              height={40}
                              className="text-secondary-main"
                            />
                          </div>
                        </CardHeader>

                        <Separator className="bg-transparent border-t border-dashed border-grey-300" />

                        <CardContent className="flex flex-col items-end gap-2 w-full p-0">
                          {solution.features.map((feature, index) => (
                            <div
                              key={index}
                              className="flex flex-row-reverse items-center justify-end gap-1 w-full"
                            >
                              <p className="body-1 text-grey-700 text-justify flex-1">
                                {feature}
                              </p>
                              <div className="w-6 h-6 shrink-0 flex items-center justify-center">
                                <Icon
                                  icon="hugeicons:checkmark-circle-02"
                                  width={24}
                                  height={24}
                                  className="text-secondary-main"
                                />
                              </div>
                            </div>
                          ))}
                        </CardContent>

                        <Separator className="bg-transparent border-t border-dashed border-grey-300" />

                        <CustomButton
                          variant="clear"
                          icon={
                            <Icon
                              icon="hugeicons:arrow-left-02"
                              width={24}
                              height={24}
                              className="text-primary-800"
                            />
                          }
                        >
                          بیشتر بخوانید
                        </CustomButton>
                      </Card>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pagination Dots - Centered */}
              <div className="flex flex-row items-center justify-center gap-2 mt-5">
                {SOLUTIONS.map((_, index) => {
                  const isActive = currentIndex === index;
                  return (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={cn(
                        "transition-all duration-300",
                        isActive
                          ? "w-[21px] h-2 bg-secondary-main rounded"
                          : "w-2 h-2 bg-grey-300 rounded-full"
                      )}
                      aria-label={`Go to card ${index + 1}`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Desktop Grid (md and above) */}
            <div className="hidden md:block">
              <div
                ref={gridContainerRef}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:max-h-[660px] overflow-y-auto scroll-smooth [&::-webkit-scrollbar]:hidden"
                style={{
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                }}
              >
                {SOLUTIONS.map((solution) => (
                  <Card
                    key={solution.id}
                    className={cn(
                      "flex flex-col items-end gap-4 p-6",
                      "border border-grey-300 rounded-xl",
                      "bg-white-main dark:bg-transparent shadow-sm"
                    )}
                  >
                    <CardHeader className="flex flex-row-reverse items-center justify-end gap-4 w-full p-0">
                      <h5 className="h5 text-grey-800 text-right flex-1">
                        {solution.title}
                      </h5>
                      <div className="w-10 h-10 shrink-0 flex items-center justify-center">
                        <Icon
                          icon="hugeicons:rocket-02"
                          width={40}
                          height={40}
                          className="text-secondary-main"
                        />
                      </div>
                    </CardHeader>

                    <Separator className="bg-transparent border-t border-dashed border-grey-300" />

                    <CardContent className="flex flex-col items-end gap-2 w-full p-0">
                      {solution.features.map((feature, index) => (
                        <div
                          key={index}
                          className="flex flex-row-reverse items-center justify-end gap-1 w-full"
                        >
                          <p className="body-1 text-grey-700 text-justify flex-1">
                            {feature}
                          </p>
                          <div className="w-6 h-6 shrink-0 flex items-center justify-center">
                            <Icon
                              icon="hugeicons:checkmark-circle-02"
                              width={24}
                              height={24}
                              className="text-secondary-main"
                            />
                          </div>
                        </div>
                      ))}
                    </CardContent>

                    <Separator className="bg-transparent border-t border-dashed border-grey-300" />

                    <CustomButton
                      variant="clear"
                      icon={
                        <Icon
                          icon="hugeicons:arrow-left-02"
                          width={24}
                          height={24}
                          className="text-primary-800"
                        />
                      }
                    >
                      بیشتر بخوانید
                    </CustomButton>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
