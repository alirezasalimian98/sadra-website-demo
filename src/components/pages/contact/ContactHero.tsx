"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CustomButton } from "@/components/custom-ui";

export default function ContactHero() {
  return (
    <section
      className={cn(
        "hero-rtl relative isolate min-h-[400px] flex items-center overflow-hidden text-white"
      )}
      style={{
        background: "linear-gradient(274.3deg, #0F2A60 0%, #375EAD 100%)",
      }}
    >
      {/* Background vector placeholder - replace with your real SVG later */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <Image
          width={780}
          height={400}
          alt="logo vector"
          src={"images/aboutus/logo-vector.svg"}
          className="absolute left-[-100px] top-0 h-[400px] w-[780px] mix-blend-soft-light 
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
    </section>
  );
}
