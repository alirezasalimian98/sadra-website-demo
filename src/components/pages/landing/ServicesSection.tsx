"use client";

import { useState } from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useResponsiveAnimation } from "@/hooks/useResponsiveAnimation";

interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
}

const SERVICES: Service[] = [
  {
    id: "consult",
    title: "مشاوره راهبردی و مطالعه امکان سنجی",
    description: "لورم ایپسوم، متن کوتاه برای معرفی حوزه فعالیت",
    image: "/images/hero/dashboard-animation/subimage-1.png",
  },
  {
    id: "process",
    title: "عارضه یابی و اصلاح فرآیندها",
    description: "لورم ایپسوم، متن کوتاه برای معرفی حوزه فعالیت",
    image: "/images/hero/dashboard-animation/subimage-2.png",
  },
  {
    id: "training",
    title: "آموزش استقرار نرم افزار",
    description: "لورم ایپسوم، متن کوتاه برای معرفی حوزه فعالیت",
    image: "/images/hero/dashboard-animation/subimage-3.png",
  },
  {
    id: "network",
    title: "پشتیبانی شبکه",
    description: "لورم ایپسوم، متن کوتاه برای معرفی حوزه فعالیت",
    image: "/images/hero/dashboard-animation/subimage-4.png",
  },
  {
    id: "finance",
    title: "مشاوره مالیاتی",
    description: "لورم ایپسوم، متن کوتاه برای معرفی حوزه فعالیت",
    image: "/images/hero/dashboard-animation/subimage-5.png",
  },
];

export function ServicesSection() {
  const firstServiceId = SERVICES[0]?.id || null;
  const [hoveredCard, setHoveredCard] = useState<string | null>(firstServiceId);

  // Use parallax on 2xl+, fade-in on smaller screens
  const { ref: parallaxRef } = useResponsiveAnimation({
    parallax: {
      strength: 500,
      maxOffset: 200,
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
      // ref={ref}
      ref={parallaxRef}
      className={cn(
        // "relative w-full py-16 md:py-20 lg:py-24 scroll-animate",
        "relative w-full py-16 md:py-20 lg:py-24 overflow-hidden",
        // isVisible && "animate-slide-up-scale"
      )}
    >
      <div>
        <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-4 md:px-6 lg:px-8">
          {/* Title Section */}
          <div className="flex flex-col items-center justify-center gap-5 mb-14 md:mb-16">
            <h2 className="h2 text-center max-w-[938px]">
              برای هر نیازی در مسیر رشد سازمان شما، خدمتی داریم؛ هر خدمت یک قدم؛
              قدم‌هایی مطمئن به سوی رشد کسب‌وکار
            </h2>
          </div>

          {/* Services Cards */}
          <Carousel
            opts={{
              align: "center",
              loop: false,
              dragFree: true,
            }}
            className="w-full"
          >
            <CarouselContent className="ml-0 items-center justify-center">
              {SERVICES.map((service) => {
                const isHovered = hoveredCard === service.id;
                return (
                  <CarouselItem key={service.id} className="pl-6 basis-auto">
                    <Card
                      onMouseEnter={() => setHoveredCard(service.id)}
                      onMouseLeave={() => setHoveredCard(firstServiceId)}
                      className={cn(
                        "relative h-[360px] rounded-xl overflow-hidden cursor-pointer transition-all duration-500 ease-in-out",
                        "shrink-0",
                        isHovered ? "w-[456px]" : "w-[216px]",
                        "border-0 shadow-lg",
                      )}
                    >
                      {/* Background Image */}
                      <div className="absolute inset-0">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          className="object-cover transition-transform duration-500 ease-in-out"
                          style={{
                            transform: isHovered ? "scale(1.05)" : "scale(1)",
                          }}
                        />
                      </div>

                      {/* Overlay - Changes from solid to gradient on hover */}
                      <div
                        className={cn(
                          "absolute inset-0 rounded-xl transition-all duration-500",
                          isHovered
                            ? "bg-gradient-to-b from-[#1B1B1B]/48 via-[#353535]/36 via-[#505050]/24 via-[#646464]/10 to-[#818181]/0"
                            : "bg-[#1B1B1B]/48",
                        )}
                      />

                      {/* Content */}
                      <div className="relative z-10 h-full flex flex-col justify-start">
                        {/* Title */}
                        <div
                          className={cn(
                            "absolute left-1 right-1 transition-all duration-500",
                            isHovered ? "top-7 h-[38px]" : "top-7 h-[32px]",
                          )}
                        >
                          <h3
                            className={cn(
                              "text-white font-semibold text-center transition-all duration-500",
                              isHovered ? "h3" : "h4",
                              "line-clamp-2",
                            )}
                            style={{
                              lineHeight: isHovered ? "38px" : "32px",
                            }}
                          >
                            {service.title}
                          </h3>
                        </div>

                        {/* Description - Appears on hover */}
                        <div
                          className={cn(
                            "absolute left-3.5 right-3.5 transition-all duration-500",
                            isHovered
                              ? "top-[73px] h-[30px] opacity-100"
                              : "top-[73px] h-0 opacity-0 overflow-hidden",
                          )}
                        >
                          <p
                            className="text-white body-2 text-right"
                            style={{
                              lineHeight: "30px",
                            }}
                          >
                            {service.description}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
