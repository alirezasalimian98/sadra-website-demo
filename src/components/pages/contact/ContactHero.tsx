"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CustomButton } from "@/components/custom-ui";

export default function ContactHero() {
  return (
    <section
      className={cn(
        "relative isolate min-h-[528px] flex items-center overflow-hidden text-white rtl",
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
            <p className="text-[14px] leading-6 text-grey-100">تماس با ما</p>

            <h1 className="m-0 text-right font-semibold text-[28px] leading-[44px] ">
              ارتباط پیوسته با صدرا افزار
            </h1>
          </div>

          <div className="flex items-center justify-end gap-5">
            <CustomButton size="lg" variant="secondaryFilled">
              ارسال تیکت خدمات پشتیبانی{" "}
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
