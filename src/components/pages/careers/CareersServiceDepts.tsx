"use client";

import React from "react";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";

const services = [
  {
    id: 1,
    icon: "basil:bag-outline",
    title: "مالی",
    description:
      "واحد مالی صدرا افزار مسئول برنامه‌ریزی، نظارت و مدیریت جریان‌های مالی با هدف تضمین سلامت و شفافیت اقتصادی شرکت است.",
  },
  {
    id: 2,
    icon: "hugeicons:chart-02",
    title: "بازرگانی",
    description:
      "مسئول تأمین، توسعه و مدیریت ارتباطات تجاری  شرکت است. در این واحد، فرآیندهای خرید، تأمین و همکاری‌های تجاری بمدیریت می‌شود.",
  },
  {
    id: 3,
    icon: "hugeicons:computer-programming-01",
    title: "منابع انسانی (HR)",
    description:
      "واحد منابع انسانی صدرا افزار بر جذب، توسعه و حمایت از سرمایه‌های انسانی شرکت تمرکز دارد تا بستری سازنده و حرفه‌ای فراهم شود.",
  },
  {
    id: 4,
    icon: "fluent:person-voice-32-regular",
    title: "تولید نرم‌افزار",
    description:
      "واحد تولید نرم‌افزار صدرا افزار وظیفه طراحی، توسعه و بهبود محصولات نرم‌افزاری را با تکیه بر استانداردهای فنی و نوآوری بر عهده دارد.",
  },

  {
    id: 5,
    icon: "streamline:customer-support-1",
    title: "پشتیبانی",
    description:
      "واحد پشتیبانی صدرا افزار با ارائه خدمات پاسخ‌گو و تخصصی، از مشتریان در بهره‌برداری مؤثر از محصولات شرکت حمایت می‌کند.",
  },
  {
    id: 6,
    icon: "codicon:server-process",
    title: "بازاریابی",
    description:
      "واحد بازاریابی صدرا افزار مسئول تحلیل بازار، توسعه استراتژی‌ها و تقویت برند برای گسترش حضور شرکت در صنعت است.",
  },
  {
    id: 7,
    icon: "hugeicons:shopping-cart-check-out-02",
    title: "فروش",
    description:
      "واحد فروش صدرا افزار با ارائه راه‌حل‌های مناسب به مشتریان و مدیریت فرآیندهای فروش، نقش محوری در رشد درآمدی شرکت ایفا می‌کند.",
  },
  {
    id: 8,
    icon: "hugeicons:store-04",
    title: "زیرساخت",
    description:
      "واحد زیرساخت صدرا افزار وظیفه طراحی، نگه‌داری و بهینه‌سازی بسترهای فنی را برای تضمین عملکرد پایدار و امن سیستم‌ها بر عهده دارد.",
  },
];

export function CareersServiceDepts({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        "w-full py-12 sm:py-16 md:py-16 lg:py-20 xl:py-20 2xl:py-20",
        className
      )}
    >
      <div className="container mx-auto w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] px-2 sm:px-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          {/* Title Section */}
          <div className="flex w-full flex-col items-start gap-5 lg:max-w-[455px]">
            <p className="text-right font-noora text-[14px] font-normal leading-6 text-grey-600">
              واحدهای ارائه خدمت در صدرا افزار
            </p>

            <h2 className="text-right font-noora text-[28px] font-semibold leading-[44px] text-grey-800">
              هر خدمت یک قدم؛ قدم‌هایی مطمئن به سوی رشد کسب‌وکار
            </h2>

            <p className="text-right font-noora text-[16px] font-normal leading-[30px] text-grey-800">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
              ستون و سطرآنچنان که لازم است
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:max-w-[880px]">
            {services.map((service) => (
              <div
                key={service.id}
                className="flex min-h-[210px] flex-col justify-start gap-4 rounded-xl border border-grey-300 bg-white p-6"
              >
                {/* Icon and Title */}
                <div className="flex items-center justify-start gap-4">
                  <Icon
                    icon={service.icon}
                    className="h-10 w-10 shrink-0 text-secondary-main"
                  />
                  <h5 className="text-right font-noora text-[16px] font-semibold leading-7 text-grey-800">
                    {service.title}
                  </h5>
                </div>

                {/* Dashed Divider */}
                <div className="w-full border-t border-dashed border-grey-300" />

                {/* Description with checkmark */}
                <div className="flex items-center justify-start gap-1">
                  <Icon
                    icon="hugeicons:checkmark-circle-02"
                    className="h-6 w-6 shrink-0 text-secondary-main"
                  />
                  <p className="flex-1 text-justify font-noora text-[16px] font-normal leading-[30px] text-grey-700">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CareersServiceDepts;
