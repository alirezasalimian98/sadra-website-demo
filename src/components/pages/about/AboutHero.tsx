"use client";

import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { CustomButton } from "@/components/custom-ui";

export function AboutHero({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        "relative isolate min-h-[528px] flex items-center overflow-hidden text-white rtl",
        className,
      )}
      style={{
        background: "linear-gradient(274.3deg, #0F2A60 0%, #375EAD 100%)",
      }}
    >
      {/* Background vector placeholder - replace with your real SVG later */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* <div
          className="absolute left-0 top-0 h-[528px] w-[780px] mix-blend-soft-light"
          style={{
            background:
              "linear-gradient(0deg, rgba(217,217,217,0.03), rgba(217,217,217,0.03)), rgba(217,217,217,0.03)",
          }}
          aria-hidden
        /> */}
        <Image
          width={780}
          height={528}
          alt="logo vector"
          src={"images/aboutus/logo-vector.svg"}
          className="absolute left-0 top-0 h-[528px] w-[780px] mix-blend-soft-light 
          bg-[linear-gradient(0deg,rgba(217,217,217,0.03),rgba(217,217,217,0.03)),rgba(217,217,217,0.03)] "
        />
      </div>

      <div className="container mx-auto max-w-[1416px] px-5">
        <div className="relative z-10 flex flex-col items-start gap-10 py-[120px] pb-20">
          <div className="flex w-full max-w-full flex-col items-start gap-5">
            <p className="text-[14px] leading-6 text-grey-100">درباره ما</p>

            <h1 className="m-0 text-right font-semibold text-[28px] leading-[44px] ">
              <span className="text-[#EF7C00]">صدرا افزار</span>؛ همراه مطمئن
              کسب‌وکارها در مدیریت و حسابداری نوین
            </h1>

            <p className="m-0 text-right text-[16px] leading-[30px] text-grey-50">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
              ستون و سطرآنچنان که لازم است.
            </p>

            <p className="m-0 text-right text-[16px] leading-[30px] text-grey-">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است.
            </p>
          </div>

          <div className="flex items-center justify-end gap-5">
            <CustomButton size="lg" variant="secondaryFilled">
              درخواست دمو رایگان
            </CustomButton>
            <CustomButton
              size="lg"
              variant="outlineLight"
              className="text-white hover:text-grey-800 "
            >
              مشاهده محصولات
            </CustomButton>
          </div>
        </div>
      </div>

      <style jsx>{`
        .rtl {
          direction: rtl;
        }
        @media (max-width: 992px) {
          section {
            min-height: auto;
          }
          h1 {
            font-size: 22px;
            line-height: 34px;
          }
          p {
            font-size: 14px;
            line-height: 26px;
          }
        }
        @media (max-width: 576px) {
          .container > div {
            align-items: flex-start;
            text-align: right;
          }
        }
      `}</style>
    </section>
  );
}

export default AboutHero;
