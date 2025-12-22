"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";
import { CustomButton } from "@/components/custom-ui";
import Image from "next/image";
import { useTheme } from "next-themes";

export function CareersApplicationForm({ className }: { className?: string }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    department: "",
    phone: "",
    description: "",
    resume: null as File | null,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, resume: e.target.files[0] });
    }
  };

  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <section
      id="application-form"
      className={cn("relative w-full py-16 sm:py-20 lg:py-50 ", className)}
    >
      {!isDark && (
        // <Image
        //   src="/images/product-page/productpage-products-section-bg.svg"
        //   alt=""
        //   fill
        //   className="object-cover"
        //   priority
        // />
        <Image
          src="/images/careers/careers-form-backimage.svg" // put your real path in /public
          alt=""
          fill
          className="absolute inset-0  object-cover"
          priority={false}
        />
      )}

      {/* Dark Mode Background SVG */}
      {isDark && (
        <Image
          src="/images/product-page/productpage-products-section-bg-dark.svg"
          alt=""
          width={1920}
          height={1008}
          className="absolute inset-0  object-cover"
          priority={false}
        />
      )}

      {/* Optional subtle overlay for better readability */}
      {/* <div className="absolute inset-0 bg-[#E5EEFF]/30" /> */}

      <div className="relative z-10 container mx-auto w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] px-2 sm:px-4 md:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12">
          {/* Title */}
          <h2 className="text-center font-noora text-[28px] font-semibold leading-[44px] text-grey-800">
            درخواست همکاری
          </h2>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex w-full flex-col gap-8">
            {/* Row 1: Full Name & Email */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {/* Full Name */}
              <div className="flex flex-col items-end gap-2">
                <label className="text-right font-noora text-[14px] font-normal leading-6 text-grey-700">
                  نام و نام خانوادگی *
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  className="h-12 w-full rounded-[10px] border border-grey-500 bg-background-100 px-3 text-right font-noora text-[14px] outline-none focus:border-primary-primary"
                  placeholder=""
                />
              </div>

              {/* Email */}
              <div className="flex flex-col items-end gap-2">
                <label className="text-right font-noora text-[14px] font-normal leading-6 text-grey-700">
                  ایمیل
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="h-12 w-full rounded-[10px] border border-grey-500 bg-background-100 px-3 text-right font-noora text-[14px] outline-none focus:border-primary-primary"
                  placeholder=""
                />
              </div>
            </div>

            {/* Row 2: Department & Phone */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {/* Department */}
              <div className="flex flex-col items-end gap-2">
                <label className="text-right font-noora text-[14px] font-normal leading-6 text-grey-700">
                  بخش *
                </label>
                <div className="relative w-full">
                  <select
                    required
                    value={formData.department}
                    onChange={(e) =>
                      setFormData({ ...formData, department: e.target.value })
                    }
                    className="h-12 w-full appearance-none rounded-[10px] border border-grey-500 bg-background-100 px-3 text-right font-noora text-[12px] text-grey-500 outline-none focus:border-primary-primary"
                  >
                    <option value="">انتخاب بخش</option>
                    <option value="برنامه‌نویسی">برنامه‌نویسی</option>
                    <option value="تحلیل">تحلیل</option>
                    <option value="پشتیبانی">پشتیبانی</option>
                    <option value="فروش">فروش</option>
                    <option value="مدیریت">مدیریت</option>
                  </select>
                  <Icon
                    icon="hugeicons:arrow-down-01"
                    className="pointer-events-none absolute left-2 top-1/2 h-6 w-6 -translate-y-1/2 text-grey-700"
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="flex flex-col items-end gap-2">
                <label className="text-right font-noora text-[14px] font-normal leading-6 text-grey-700">
                  شماره تماس *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="h-12 w-full rounded-[10px] border border-grey-500 bg-background-100 px-3 text-right font-noora text-[12px] text-grey-500 outline-none focus:border-primary-primary"
                  placeholder="شماره تماس خود را وارد کنید"
                />
              </div>
            </div>

            {/* Row 3: Description & Resume */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {/* Description */}
              <div className="flex flex-col items-end gap-2">
                <label className="text-right font-noora text-[14px] font-normal leading-6 text-grey-700">
                  توضیحات
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={7}
                  className="w-full rounded-[10px] border border-grey-500 bg-background-100 p-3 text-right font-noora text-[14px] outline-none focus:border-primary-primary"
                  placeholder=""
                />
              </div>

              {/* Resume Upload */}
              <div className="flex flex-col items-end gap-2">
                <label className="text-right font-noora text-[14px] font-normal leading-6 text-grey-700">
                  فایل رزومه*
                </label>
                <div className="relative w-full">
                  <input
                    type="file"
                    required
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="h-12 w-full cursor-pointer rounded-[10px] border border-grey-500 bg-background-100 px-3 text-right font-noora text-[12px] text-grey-500 outline-none file:mr-4 file:rounded-md file:border-0 file:bg-primary-primary file:px-4 file:py-1 file:text-sm file:text-white hover:file:bg-primary-800 focus:border-primary-primary"
                  />
                  <Icon
                    icon="hugeicons:upload-01"
                    className="pointer-events-none absolute left-2 top-1/2 h-6 w-6 -translate-y-1/2 text-grey-700"
                  />
                </div>
                <p className="text-right font-noora text-[12px] text-grey-500">
                  فرمت‌های مجاز: PDF، DOC، DOCX
                </p>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center">
              <CustomButton type="submit" size="lg" variant="secondaryFilled">
                ارسال درخواست
              </CustomButton>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default CareersApplicationForm;
