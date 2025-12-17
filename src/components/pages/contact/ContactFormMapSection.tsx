"use client";

import Image from "next/image";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";
import dynamic from "next/dynamic";

export default function ContactFormMapSection() {
  const LeafletMapBox = dynamic(() => import("./LeafletMapBox"), {
    ssr: false,
  });

  return (
    <section dir="rtl" className="relative w-full py-12 md:py-40 h-[1128px]">
      <Image
        src="/images/contactus/contactus-backimage.svg" // put your real path in /public
        alt=""
        fill
        className="object-cover"
        priority={false}
      />
      {/* Optional overlay (if you need to keep text readable) */}
      {/* <div className="absolute inset-0 bg-[#E5EEFF]/60" /> */}
      {/* same width as navbar */}
      <div className="relative z-10 w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-12">
          {/* RIGHT: address + map + buttons (Figma: 672w) */}
          <div className="w-full lg:w-[672px] flex flex-col items-center gap-6">
            {/* Address row */}
            <div className="w-full rounded-lg bg-transparent">
              <div className="flex flex-row-reverse items-center gap-4 w-full">
                <div className="flex flex-col items-start gap-2 flex-1">
                  <p className="text-[14px] leading-6 font-medium text-[#32323A] text-right">
                    نشانی
                  </p>
                  <p className="text-[16px] leading-[30px] font-normal text-[#32323A] text-right">
                    تهران، سهروردی شمالی، خیابان خرمشهر، جنب پمپ بنزین، پلاک ۸۸،
                    طبقه ۳
                  </p>
                </div>

                <span className="w-10 h-10 rounded-full bg-secondary-main flex items-center justify-center shrink-0">
                  <Icon
                    icon="basil:location-outline"
                    width={24}
                    height={24}
                    className="text-white"
                  />
                </span>
              </div>
            </div>

            {/* Map box (Figma: image 10, 672x578, border 1px #ADADB0, radius 8) */}
            <div
              className="relative w-full h-[300px] sm:h-[420px] lg:h-[550px] rounded-lg overflow-hidden
             border border-[#ADADB0] bg-white"
            >
              {/* TEMP image placeholder. Replace with GoogleMap component later */}
              <LeafletMapBox />
            </div>

            {/* Help buttons row (3 buttons) */}
            <div className="w-full flex flex-col sm:flex-row-reverse gap-3 sm:gap-6">
              {[
                "مسیریابی با بلد",
                "مسیریابی با نشان",
                "مسیریابی با گوگل مپ",
              ].map((t) => (
                <button
                  key={t}
                  type="button"
                  className="w-full sm:w-1/3 h-10 rounded-xl border-[1.5px] border-primary-800 text-primary-800 text-[14px] font-medium"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* LEFT: form (Figma: 648w) */}
          <div className="w-full lg:w-[648px] flex flex-col gap-8">
            {/* Inputs */}
            <div className="flex flex-col gap-6">
              <Field label="نام و نام خانوادگی *">
                <input className={inputCls} placeholder="" />
              </Field>

              <Field label="ایمیل">
                <input className={inputCls} placeholder="" />
              </Field>

              <Field label="بخش *">
                <select className={inputCls}>
                  <option value="">انتخاب کنید</option>
                  <option value="sales">فروش</option>
                  <option value="support">پشتیبانی</option>
                </select>
              </Field>

              <Field label="شماره تماس *">
                <input className={inputCls} placeholder="" />
              </Field>

              <Field label="توضیحات">
                <textarea className={cn(inputCls, "h-[168px] resize-none")} />
              </Field>
            </div>

            {/* Submit */}
            <button
              type="button"
              className="w-full h-12 rounded-xl bg-secondary-main text-white text-[14px] font-medium"
            >
              ارسال پیام
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="w-full flex flex-col items-start gap-2">
      <label className="text-[14px] leading-6 font-normal text-[#394050] text-right">
        {label}
      </label>
      <div className="w-full">{children}</div>
    </div>
  );
}

const inputCls =
  "w-full h-12 rounded-[10px] bg-[#FAFAF9] border border-[#9EA2AE] px-3 text-right text-[14px] text-[#32323A] outline-none focus:ring-2 focus:ring-primary-300";
