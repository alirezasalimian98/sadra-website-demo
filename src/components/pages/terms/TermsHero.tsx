"use client";

import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { CustomButton } from "@/components/custom-ui";

export function TermsHero({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        "hero-rtl relative isolate min-h-[360px] flex items-center overflow-hidden text-white",
        className
      )}
      style={{
        background: "linear-gradient(274.3deg, #0F2A60 0%, #375EAD 100%)",
      }}
    >
      {/* Background vector placeholder - replace with your real SVG later */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <Image
          width={780}
          height={360}
          alt="logo vector"
          src={"images/aboutus/logo-vector.svg"}
          className="absolute left-[-100px] top-0 h-[360px] w-[780px] mix-blend-soft-light 
          bg-[linear-gradient(0deg,rgba(217,217,217,0.03),rgba(217,217,217,0.03)),rgba(217,217,217,0.03)] "
        />
      </div>

      <div className="container mx-auto max-w-[1416px] px-5">
        <div className="relative z-10 flex flex-col items-start gap-10 py-[120px] pb-20">
          <div className="flex w-full max-w-full flex-col items-center justify-center gap-5">
            <h1 className="m-0 text-right font-semibold text-[28px] leading-[44px]">
              قوانین و شرایط استفاده از محصولات صدرا افزار
            </h1>

            <h1 className="m-0 text-right font-semibold text-[28px] leading-[44px] text-secondary-main ">
              صدرا افزار{" "}
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TermsHero;
