"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CustomButton } from "@/components/custom-ui";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { PRODUCTS } from "@/lib/products"; // Import shared data
import Link from "next/link";
import { useResponsiveAnimation } from "@/hooks/useResponsiveAnimation";

interface Product {
  label: string;
  title: string;
  description: string;
  description2: string;
  buttonText: string;
  image: string;
  color: string;
  slug: string;
}

// const PRODUCTS: Product[] = [
//   {
//     label: "محصولات ما",
//     title: "صدرا",
//     description:
//       "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است",
//     description2:
//       "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
//     buttonText: "مشاهده بیشتر",
//     image: "/images/section/product/product-image-1.png",
//     color: "#2A92E5",
//     slug: "sadra",
//   },
//   {
//     label: "محصولات ما",
//     title: "آهن افزار",
//     description:
//       "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است",
//     description2:
//       "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
//     buttonText: "مشاهده بیشتر",
//     image: "/images/section/product/product-image-2.png",
//     color: "#EF7C00",
//     slug: "ahanafzar",
//   },
//   {
//     label: "محصولات ما",
//     title: "سامانه مودیان",
//     description:
//       "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است",
//     description2:
//       "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
//     buttonText: "مشاهده بیشتر",
//     image: "/images/section/product/product-image-3.png",
//     color: "#16A34A",
//     slug: "movadian",
//   },
// ];

export function OurProductsSection() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const sectionRef = useRef<HTMLElement>(null);
  const productsContainerRef = useRef<HTMLDivElement>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollEndTimerRef = useRef<NodeJS.Timeout | null>(null);
  const [activeProductIndex, setActiveProductIndex] = useState(0);
  const isScrollingRef = useRef(false);

  // Track which product content is in view - updates image when text scrolls in front
  useEffect(() => {
    const section = sectionRef.current;
    const productsContainer = productsContainerRef.current;
    if (!section || !productsContainer) return;

    const checkScreenSize = () => window.innerWidth >= 1024;
    let isLocked = false;

    const lockBodyScroll = () => {
      if (!isLocked) {
        document.body.style.overflow = "hidden";
        isLocked = true;
      }
    };

    const unlockBodyScroll = () => {
      if (isLocked) {
        document.body.style.overflow = "";
        isLocked = false;
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (!checkScreenSize()) return;

      const sectionRect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Check if section is in viewport (covering the viewport)
      const isInViewport =
        sectionRect.top <= 0 && sectionRect.bottom >= viewportHeight;

      if (!isInViewport) {
        unlockBodyScroll();
        return; // Allow normal scroll
      }

      // Lock body scroll when section is active
      lockBodyScroll();

      const delta = e.deltaY;
      const currentScroll = productsContainer.scrollTop;
      const maxScroll =
        productsContainer.scrollHeight - productsContainer.clientHeight;

      const scrollingDown = delta > 0;
      const scrollingUp = delta < 0;
      const atTop = currentScroll <= 1;
      const atBottom = currentScroll >= maxScroll - 1;

      // If we can scroll within the products container
      if ((scrollingDown && !atBottom) || (scrollingUp && !atTop)) {
        e.preventDefault();
        e.stopPropagation();
        productsContainer.scrollTop += delta * 0.5;
        isScrollingRef.current = true;

        if (scrollEndTimerRef.current) {
          clearTimeout(scrollEndTimerRef.current);
        }

        scrollEndTimerRef.current = setTimeout(() => {
          isScrollingRef.current = false;
        }, 150);
      } else {
        // At boundaries - unlock body and allow page scroll
        unlockBodyScroll();
        // Don't prevent default at boundaries to allow page scroll to continue
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && checkScreenSize()) {
            // Attach to window for entire viewport coverage
            window.addEventListener("wheel", handleWheel, { passive: false });
          } else {
            window.removeEventListener("wheel", handleWheel);
            unlockBodyScroll();
            isScrollingRef.current = false;
          }
        });
      },
      {
        threshold: [0, 0.1, 0.5, 0.9, 1],
        rootMargin: "0px",
      }
    );

    observer.observe(section);

    const handleResize = () => {
      if (!checkScreenSize()) {
        window.removeEventListener("wheel", handleWheel);
        unlockBodyScroll();
        isScrollingRef.current = false;
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("resize", handleResize);
      unlockBodyScroll();
      if (scrollEndTimerRef.current) {
        clearTimeout(scrollEndTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const productsContainer = productsContainerRef.current;
    if (!productsContainer) return;

    const observers = contentRefs.current.map((ref, index) => {
      if (!ref) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveProductIndex(index);
            }
          });
        },
        {
          threshold: 0.5,
          root: productsContainerRef.current,
        }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, []);

  // Use parallax on 2xl+, fade-in on smaller screens
  const { ref: parallaxRef } = useResponsiveAnimation({
    parallax: {
      strength: 300,
      maxOffset: 100,
      axis: "y",
      target: "firstChild",
    },
    fadeIn: {
      threshold: 0.1,
      duration: 800,
      delay: 0,
    },
  });

  return (
    <section
      // ref={(el) => {
      //   if (sectionRef) sectionRef.current = el;
      //   animationRef(el);
      // }}
      ref={parallaxRef}
      className={cn(
        "relative w-full py-0 md:py-16 lg:py-20  min-h-screen overflow-y-clip "
        // isVisible && "animate-slide-right-rotate"
      )}
    >
      <div className="py-15">
        {/* Background Section with SVG Pattern (Light) or PNG (Dark) */}
        <div className="absolute inset-0 left-0 right-0 w-full h-full min-h-full">
          <div className="relative w-full h-full min-h-full">
            {isDark ? (
              <Image
                src="/images/section/our-product-section-dark.png"
                alt="Our Products Background Dark"
                fill
                className="object-cover object-bottom"
                priority
                sizes="100vw"
              />
            ) : (
              <Image
                src="/images/section/our-product-section.svg"
                alt="Our Products Background"
                fill
                className="object-cover object-bottom"
                priority
                sizes="100vw"
              />
            )}
          </div>
        </div>

        {/* Content Container */}
        <div
          className="relative z-10 w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl
      xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto"
        >
          <div className="">
            {/* Title Section */}
            <div className="flex flex-col items-center justify-center mb-8 md:mb-12 lg:mb-[50px]">
              <h2 className="h2 text-center max-w-[938px]">محصولات ما</h2>
              <h2 className="h2 text-center max-w-[938px]">
                برای مدیریت کسب و کار شما
              </h2>
            </div>

            {/* Main Container with Fixed Image */}
            <div className="relative">
              {/* FIXED IMAGE CONTAINER - Only visible on lg and above */}
              <div className="hidden lg:block">
                <div className="absolute left-0 top-0 md:top-10 sm:top-10  2xl:top-30 lg:top-0 w-full pointer-events-none z-0">
                  <div className="flex justify-end items-start w-full px-8 xl:px-12 2xl:px-0">
                    {/* Responsive image container - scales smoothly */}
                    <div className="relative lg:w-[340px] lg:h-[306px] xl:w-[400px] xl:h-[360px] 2xl:w-[456px] 2xl:h-[411px]">
                      {/* Animated Background SVG */}
                      <div className="absolute w-full h-full">
                        {PRODUCTS.map((product, index) => (
                          <Image
                            key={index}
                            src={`/images/section/product/product-backimage-${index + 1}.svg`}
                            alt={`${product.title} Background`}
                            fill
                            className={cn(
                              "object-contain transition-opacity duration-700 ease-in-out",
                              index === activeProductIndex
                                ? "opacity-100"
                                : "opacity-0"
                            )}
                          />
                        ))}
                      </div>

                      {/* Animated Product Images - scales proportionally */}
                      <div
                        className="relative lg:w-[396px] lg:h-[267px] xl:w-[466px] 
                    xl:h-[314px] 2xl:w-[527px] 2xl:h-[355px]"
                      >
                        <div
                          className="absolute w-full h-full lg:left-[150px] 
                      lg:top-[15px] xl:left-[195px] xl:top-[18px] 2xl:left-[250px] 2xl:top-[20px]"
                        >
                          {PRODUCTS.map((product, index) => (
                            <Image
                              key={index}
                              src={product.image}
                              alt={product.title}
                              fill
                              className={cn(
                                "rounded-lg drop-shadow-lg object-cover transition-opacity duration-700",
                                index === activeProductIndex
                                  ? "opacity-100"
                                  : "opacity-0"
                              )}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* SCROLLING CONTENT CONTAINER */}
              <div
                ref={productsContainerRef}
                className="flex flex-col items-center
   overflow-y-auto overflow-x-hidden
   max-h-none md:max-h-none lg:max-h-[calc(100vh-300px)]
   snap-none lg:snap-y lg:snap-proximity
   [&::-webkit-scrollbar]:hidden
   scroll-smooth relative z-10"
                style={{
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                  scrollBehavior: "smooth",
                }}
              >
                {PRODUCTS.map((product, index) => (
                  <Card
                    key={index}
                    className={cn(
                      "flex flex-col w-full items-start",
                      "lg:flex-row-reverse lg:justify-between lg:items-start",
                      "lg:snap-start min-h-[500px] md:min-h-[550px] lg:min-h-[800px]",
                      "py-8 md:py-12 lg:py-30 gap-6 md:gap-8 lg:gap-6 xl:gap-10 2xl:gap-16",
                      "border-0 shadow-none bg-transparent"
                    )}
                  >
                    {/* Mobile & Tablet Image - Smaller to show background shape */}
                    <div className="relative w-full h-[300px] sm:h-[350px] md:h-[411px] flex items-center justify-center lg:hidden">
                      <div
                        className="absolute w-full max-w-[320px] md:max-w-[456px] 
                      sm:max-w-[380px] max-sm:max-w-[280px] max-sm:max-h-[350px] h-full"
                      >
                        <Image
                          src={`/images/section/product/product-backimage-${index + 1}.svg`}
                          alt={`${product.title} Background`}
                          fill
                          className="object-contain"
                        />
                      </div>
                      {/* Smaller image container with padding to show background */}
                      <div className="relative w-[75%] h-[80%] z-10">
                        <Image
                          src={product.image}
                          alt={product.title}
                          fill
                          className="rounded-lg drop-shadow-lg object-contain"
                        />
                      </div>
                    </div>

                    {/* Spacer matching fixed image size - scales with breakpoints */}
                    <div className="hidden lg:block lg:w-[340px] xl:w-[400px] 2xl:w-[456px] shrink-0" />

                    {/* Product Content - Always vertical layout */}
                    <div
                      ref={(el) => {
                        contentRefs.current[index] = el;
                      }}
                      className={cn(
                        "flex flex-col px-5 items-end gap-6 md:gap-8 lg:gap-10 w-full",
                        "lg:flex-1 lg:max-w-[350px] xl:max-w-[480px] 2xl:max-w-[650px]",
                        "relative z-10"
                      )}
                    >
                      <div className="flex flex-col items-end gap-3 md:gap-4 lg:gap-5 w-full">
                        <p className="body-3 text-grey-600 text-right w-full">
                          {product.label}
                        </p>
                        <h2 className="h2 text-right w-full">
                          {product.title}
                        </h2>
                        <p className="body-1 text-grey-800 text-right w-full leading-relaxed">
                          {product.description}
                        </p>
                      </div>

                      {/* Always vertical layout - removed sm:flex-row */}
                      <div className="flex flex-col items-start gap-4 w-full">
                        <p className="body-1 text-grey-800 text-right w-full leading-relaxed">
                          {product.description2}
                        </p>
                        {/* <CustomButton
                        variant="outline"
                        size="md"
                        className="shrink-0 h-[40px] px-4 py-3 rounded-xl"
                      >
                        {product.buttonText}
                      </CustomButton> */}
                        <Link href={`/products/${product.slug}`}>
                          <CustomButton
                            variant="outline"
                            size="md"
                            className="shrink-0 h-[40px] px-4 py-3 rounded-xl"
                          >
                            {product.buttonText}
                          </CustomButton>
                        </Link>
                      </div>
                    </div>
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
