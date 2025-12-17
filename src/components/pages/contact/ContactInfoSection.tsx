"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";

function OrangeIconBadge({ icon }: { icon: string }) {
  return (
    <span className="relative w-10 h-10 shrink-0">
      <span className="absolute inset-0 rounded-full bg-secondary-main" />
      <span className="absolute inset-0 flex items-center justify-center text-white">
        <Icon icon={icon} width={24} height={24} />
      </span>
    </span>
  );
}

type ItemProps = {
  icon: string;
  title: string;
  subtitle: string;
  value: React.ReactNode;
};

function ContactItem({ icon, title, subtitle, value }: ItemProps) {
  return (
    <div className="flex flex-col items-start gap-4 w-full">
      <OrangeIconBadge icon={icon} />

      <div className="flex flex-col items-start gap-4 w-full">
        <div className="flex flex-row items-center justify-between gap-5 w-full">
          <h4 className="text-grey-800 font-semibold text-[20px] leading-8 text-right">
            {title}
          </h4>
        </div>

        <p className="text-grey-800 text-[16px] leading-[30px] text-right">
          {subtitle}
        </p>

        <div className="text-grey-800 font-medium text-[16px] leading-[30px] text-right w-full break-words">
          {value}
        </div>
      </div>
    </div>
  );
}

export default function ContactInfoSection() {
  return (
    <section dir="rtl" className="w-full py-10 md:py-14">
      <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-4">
        <div className="flex flex-col items-center gap-8 md:gap-12">
          {/* Title */}
          <h2 className="h2 text-center">با ما در ارتباط باشید.</h2>

          {/* Spec card */}
          <div
            className={cn(
              "w-full rounded-[20px]",
              "bg-white-main border border-grey-200",
              "px-4 sm:px-6 md:px-10 py-6 md:py-8",
            )}
          >
            {/* Desktop = 3 columns + separators. Mobile = stacked */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr] gap-8 lg:gap-10 items-center">
              {/* Social */}
              <ContactItem
                icon="la:telegram" // replace if you want another icon
                title="شبکه‌های اجتماعی"
                subtitle="ما را دنبال کنید."
                value={<span dir="ltr">@sadraafzar</span>}
              />

              {/* Separator */}
              <div className="hidden lg:block w-[1px] h-[90px] bg-primary-700/60" />

              {/* Email */}
              <ContactItem
                icon="weui:email-outlined"
                title="پست الکترونیک"
                subtitle="با کارشناسان ما در ارتباط باشید."
                value={
                  <Link
                    href="mailto:info@sadraafzar.com"
                    className="hover:text-primary-main transition-colors"
                    dir="ltr"
                  >
                    info@sadraafzar.com
                  </Link>
                }
              />

              {/* Separator */}
              <div className="hidden lg:block w-[1px] h-[90px] bg-primary-700/60" />

              {/* Phone */}
              <ContactItem
                icon="hugeicons:calling"
                title="تماس با ما"
                subtitle="با کارشناسان ما در ارتباط باشید."
                value={<span dir="ltr">021-43000843</span>}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
