"use client";

import { useParallaxEnterStop, useParallaxScroll } from "@/hooks";
import { cn } from "@/lib/utils";
import { Icon } from "@iconify/react";

type Pin = {
  id: string;
  // Use percentages so it scales with the background
  left: string; // e.g. "83.3%"
  top: string; // e.g. "22%"
  lineH: number; // dashed line height in px (like figma 73/92/100/135...)
  year: string;
  text: string;
  textColor?: "white" | "black";
  contentSide?: "top" | "bottom";
};

const PINS: (Pin & { contentSide: "top" | "bottom" })[] = [
  {
    id: "p1",
    left: "83.1%",
    top: "10%",
    lineH: 100,
    year: "1376",
    text: "تاسیس شرکت صدرا افزار",
    textColor: "black",
    contentSide: "top",
  },
  {
    id: "p2",
    left: "71.2%",
    top: "37%",
    lineH: 73,
    year: "1380",
    text: "انتخاب به عنوان مشاور بانک صنعت و معدن",
    textColor: "white",
    contentSide: "bottom",
  },
  {
    id: "p3",
    left: "58%",
    top: "9%",
    lineH: 126,
    year: "1382",
    text: "انتخاب به عنوان مشاور بانک صنعت و معدن ",
    textColor: "black",
    contentSide: "top",
  },
  {
    id: "p4",
    left: "45.9%",
    top: "37%",
    lineH: 92,
    year: "1383 ",
    text: "همکاری با شرکت تهیه و تولید ...",
    textColor: "white",
    contentSide: "bottom",
  },
  {
    id: "p5",
    left: "28%",
    top: "2%",
    lineH: 79,
    year: "1384",
    text: "تاسیس ........",
    textColor: "black",
    contentSide: "top",
  },
  {
    id: "p6",
    left: "16.5%",
    top: "18%",
    lineH: 135,
    year: "1400 ",
    text: "تاسیس ..........",
    textColor: "white",
    contentSide: "bottom",
  },
];

function MapPin({ pin }: { pin: Pin }) {
  const side = pin.contentSide ?? "top";

  const Content = (
    <div className="flex flex-col justify-center items-start">
      {/* Year + icon */}
      <div className="flex flex-row-reverse items-center justify-center gap-1">
        <span className="text-[12px] leading-[19px] text-[#A5A5A5]">
          {pin.year}
        </span>

        <Icon
          color="#54D4F2"
          icon="akar-icons:location"
          width="24"
          height="24"
        />
      </div>

      {/* Text */}
      <p
        className={cn(
          "text-[12px] leading-[19px] text-justify",
          pin.textColor === "white"
            ? "text-white"
            : "text-black dark:text-white"
        )}
      >
        {pin.text}
      </p>
    </div>
  );

  const DashAndDot = (
    <>
      {side === "top" ? (
        <>
          {/* Dashed line */}
          <div className="w-[16px] flex justify-center -translate-x-[4px]">
            <div
              style={{ height: pin.lineH, borderLeft: "2px dashed #A5A5A5" }}
            />
          </div>

          {/* Dot */}
          <span
            className="w-[8px] h-[8px] rounded-full -translate-x-[7.5px]"
            style={{ backgroundColor: "#54D4F2", border: "1px solid #FFFFFF" }}
          />
        </>
      ) : (
        <>
          {" "}
          {/* Dot */}
          <span
            className="w-[8px] h-[8px] rounded-full -translate-x-[8px]"
            style={{ backgroundColor: "#54D4F2", border: "1px solid #FFFFFF" }}
          />
          {/* Dashed line */}
          <div className="w-[16px] flex justify-center -translate-x-[4px]">
            <div
              style={{ height: pin.lineH, borderLeft: "2px dashed #A5A5A5" }}
            />
          </div>
        </>
      )}
    </>
  );

  return (
    <div
      className="absolute"
      style={{ left: pin.left, top: pin.top, width: 109 }}
    >
      <div className="flex flex-col items-start gap-1">
        {side === "top" ? (
          <>
            {Content}
            {DashAndDot}
          </>
        ) : (
          <>
            {DashAndDot}
            {Content}
          </>
        )}
      </div>
    </div>
  );
}

export function AboutGradientMapSection() {
  const { ref: floatingEnterRef } = useParallaxEnterStop({
    from: 500, // start more bottom (try 420–700)
    ease: 0.2, // slower + smoother (try 0.02–0.06)
    startAtVH: 0.995, // start very near bottom
    endAtVH: 0.45, // when it should be basically settled
  });
  return (
    <section
      ref={floatingEnterRef}
      dir="rtl"
      className={cn(
        "relative w-[1920px] overflow-hidden",
        // section height (match your design; tune if needed)
        "h-[720px] md:h-[860px] lg:h-[962px]",
        // background image
        "bg-[url('/images/aboutus/companymap-backimage.svg')] bg-no-repeat bg-center bg-cover"
      )}
    >
      <div>
        {/* Pins overlay (absolute relative to section) */}
        <div className="absolute inset-0">
          {PINS.map((pin) => (
            <MapPin key={pin.id} pin={pin} />
          ))}
        </div>

        {/* Content at bottom (navbar width) */}
        <div className="absolute inset-x-0 bottom-0 pb-10 md:pb-16">
          <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-4">
            <div className="flex flex-col items-start gap-5">
              <p className="body-3 text-grey-100 text-right dark:text-white">
                درباره ما
              </p>
              <h2 className="h2 text-right text-white-main dark:text-white">
                <span className="text-secondary-main dark:text-primary-main">
                  صدرا افزار؛
                </span>
                همراه مطمئن کسب‌وکارها در مدیریت و حسابداری نوین
              </h2>
              <p className="body-1 text-right text-grey-50 dark:text-white">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله
                در ستون و سطرآنچنان که لازم است
              </p>
              <p className="body-1 text-right text-grey-50 dark:text-white">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                استفاده از طراحان گرافیک است.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
