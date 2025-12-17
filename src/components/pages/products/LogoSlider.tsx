"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const COMPANY_LOGOS = [
  {
    id: 1,
    src: "/images/section/customers/company logo (1).png",
    alt: "فولاد سپاهان",
  },
  {
    id: 2,
    src: "/images/section/customers/company logo (3).png",
    alt: "شرکت پارت",
  },
  {
    id: 3,
    src: "/images/section/customers/company logo (2).png",
    alt: "تحفه",
  },
  {
    id: 4,
    src: "/images/section/customers/company logo (3).png",
    alt: "ذوب آهن",
  },
  {
    id: 5,
    src: "/images/section/customers/company logo (2).png",
    alt: "فولاد مبارکه",
  },
  {
    id: 6,
    src: "/images/section/customers/company logo.png",
    alt: "شرکت دیگر",
  },
];

export function LogoSlider() {
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let animationId: number;
    let position = 0;
    const speed = 1; // Adjust speed as needed

    const animate = () => {
      position += speed;

      // Calculate width of one logo item (logo + gap)
      const itemWidth = 8000 + 197; // 80px logo + 197px gap
      const singleSetWidth = COMPANY_LOGOS.length * itemWidth;

      // When we've scrolled one complete set, instantly reset to create seamless loop
      if (Math.abs(position) >= singleSetWidth) {
        position = position + singleSetWidth;
      }

      slider.style.transform = `translateX(${position}px)`;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  // Repeat logos many times to fill the screen and ensure smooth scrolling
  const infiniteLogos = Array(20).fill(COMPANY_LOGOS).flat();

  return (
    <div className="w-full overflow-hidden py-10">
      <div className="relative w-full max-w-[1416px] mx-auto">
        <div className="overflow-hidden">
          <div
            ref={sliderRef}
            className="flex items-center gap-[197px]"
            style={{ width: "fit-content" }}
          >
            {infiniteLogos.map((company, index) => (
              <div
                key={`${company.id}-${index}`}
                className="flex flex-col items-center gap-1 w-20 h-20 flex-shrink-0"
              >
                <div className="relative w-20 h-20">
                  <Image
                    src={company.src}
                    alt={company.alt}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
