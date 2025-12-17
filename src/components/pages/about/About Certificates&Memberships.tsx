"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";
import { CustomButton } from "@/components/custom-ui";

type TabKey = "cat1" | "cat2" | "cat3";

type CertCard = {
  id: string;
  title: string;
  desc: string;
  img: string; // "/images/about/certs/xxx.png"
  date?: string; // optional
};

const TABS: { key: TabKey; label: string }[] = [
  { key: "cat3", label: "گواهی‌نامه‌ها" },
  { key: "cat2", label: "مجوزها" },
  { key: "cat1", label: "عضویت‌ها" },
];

// TODO: replace with your real data (4+ items per tab recommended)
const CERTS: Record<TabKey, CertCard[]> = {
  cat1: [
    {
      id: "iso-9001",
      title: "عضویت در سازمان نظام صنفی رایانه‌ای کشور",
      desc: "با کسب این مجوز، شرکت علوم سبز مجاز به انجام فعالیت‌های مشاوره، نظارت، طراحی، تولید، نصب و راه‌اندازی، توسعه و پشتیبانی است.",
      img: "/images/aboutus/certi-1.png",
      date: "27 مرداد 1403",
    },
    {
      id: "afta",
      title: "عضویت در فروم اینترنت اشیای ایران",
      desc: "ایفای نقش مؤثر و شایسته در حوزه فعالیت‌های مربوطه، با حضور حداکثری در مجامع و انجمن‌های فعال",
      img: "/images/aboutus/certi-2.png",
      date: "27 مرداد 1403",
    },
    {
      id: "iot-forum",
      title: "پروانه فعالیت در حوزه خدمات عملیاتی افتا",
      desc: "با اتکا به احراز صلاحیت به‌عمل‌آمده از سوی «مرکز مدیریت راهبردی افتا» شرکت علوم سبز مجاز است در زمینه «پیاده‌سازی مرکز عملیات امنیت و تیم پاسخ به رخداد» در کلیه مراکز کشور فعالیت نماید.",
      img: "/images/aboutus/certi-3.png",
      date: "27 مرداد 1403",
    },
    {
      id: "nsc",
      title: "گواهی ایزو مدیریت کیفیت ISO9001:2015",
      desc: "دریافت این گواهی‌نامه، اهتمام شرکت علوم سبز را در راستای کسب فرصت در محیط رقابتی امروز، اثبات توانایی در ارائه محصولات با کیفیت و ارتقای سطح رضایت‌مندی مشتریان نشان می‌دهد.",
      img: "/images/aboutus/certi-4.png",
      date: "27 مرداد 1403",
    },
  ],
  cat2: [
    {
      id: "c2-1",
      title: "نمونه دسته ۲ - ۱",
      desc: "متن نمونه.",
      img: "/images/aboutus/certi-1.png",
    },
    {
      id: "c2-2",
      title: "نمونه دسته ۲ - ۲",
      desc: "متن نمونه.",
      img: "/images/aboutus/certi-2.png",
    },
    {
      id: "c2-3",
      title: "نمونه دسته ۲ - ۳",
      desc: "متن نمونه.",
      img: "/images/aboutus/certi-4.png",
    },
    {
      id: "c2-4",
      title: "نمونه دسته ۲ - ۴",
      desc: "متن نمونه.",
      img: "/images/aboutus/certi-3.png",
    },
  ],
  cat3: [
    {
      id: "c3-1",
      title: "نمونه دسته ۳ - ۱",
      desc: "متن نمونه.",
      img: "/images/aboutus/certi-4.png",
    },
    {
      id: "c3-2",
      title: "نمونه دسته ۳ - ۲",
      desc: "متن نمونه.",
      img: "/images/aboutus/certi-3.png",
    },
    {
      id: "c3-3",
      title: "نمونه دسته ۳ - ۳",
      desc: "متن نمونه.",
      img: "/images/aboutus/certi-2.png",
    },
    {
      id: "c3-4",
      title: "نمونه دسته ۳ - ۴",
      desc: "متن نمونه.",
      img: "/images/aboutus/certi-1.png",
    },
  ],
};

const VISIBLE = 4;

export default function AboutCertificatesSection() {
  const [activeTab, setActiveTab] = useState<TabKey>("cat1");
  const [animKey, setAnimKey] = useState(0);

  const tabIndex = TABS.findIndex((t) => t.key === activeTab);

  const canPrev = tabIndex > 0;
  const canNext = tabIndex < TABS.length - 1;

  const visibleCards = useMemo(() => {
    const list = CERTS[activeTab] ?? [];
    return list.slice(0, VISIBLE); // always first 4 of the category
  }, [activeTab]);

  const setTab = (tab: TabKey) => {
    setActiveTab(tab);
    setAnimKey((k) => k + 1);
  };

  const prevTab = () => {
    if (!canPrev) return;
    setTab(TABS[tabIndex - 1]!.key);
  };

  const nextTab = () => {
    if (!canNext) return;
    setTab(TABS[tabIndex + 1]!.key);
  };

  return (
    <section className="w-full py-10 md:py-20">
      {/* same width pattern as navbar/landing sections */}
      <div
        className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-4"
        dir="rtl"
      >
        {/* title + arrows */}
        <div className="flex flex-row justify-between items-center gap-2 w-full">
          <h2 className="h2 text-right">عضویت‌ها، مجوزها و گواهی‌نامه‌ها</h2>

          <div className="flex gap-4">
            <CustomButton
              onClick={nextTab}
              size="md"
              variant="outline"
              icon={<Icon icon="ooui:next-ltr" />}
              disabled={!canNext}
              className={cn(
                "w-10 h-10 rounded-xl border-[1.5px] flex items-center justify-center",
                canNext
                  ? "border-primary-800 text-primary-800"
                  : "border-grey-200 text-grey-400",
              )}
              aria-label="next category"
            />
            <CustomButton
              onClick={prevTab}
              size="md"
              variant="outline"
              icon={<Icon icon="ooui:next-rtl" />}
              disabled={!canPrev}
              className={cn(
                "w-10 h-10 rounded-xl border-[1.5px] flex items-center justify-center",
                canPrev
                  ? "border-primary-800 text-primary-800"
                  : "border-grey-200 text-grey-400",
              )}
              aria-label="prev category"
            />
          </div>
        </div>

        {/* tabs */}
        <div className="flex flex-row-reverse justify-start md:justify-end items-center gap-2 w-full mt-9 overflow-x-auto">
          {TABS.map((t) => (
            <CustomButton
              key={t.key}
              onClick={() => setTab(t.key)}
              variant="clear"
              size="md"
              className={cn(
                "",
                activeTab === t.key
                  ? "bg-secondary-main text-white-main"
                  : "bg-grey-100 text-grey-600  ",
              )}
            >
              {t.label}
            </CustomButton>
          ))}
        </div>

        {/* cards (smooth when tab changes) */}
        <div
          key={`${activeTab}-${animKey}`}
          className="mt-6 animate-[fadeSlide_320ms_ease-out]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleCards.map((card) => (
              <article
                key={card.id}
                className="flex flex-col bg-white-main rounded-lg overflow-hidden"
              >
                <div className="relative w-full h-[180px] bg-white-main">
                  <Image
                    src={card.img}
                    alt={card.title}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 324px, (min-width: 640px) 50vw, 100vw"
                  />
                </div>

                <div className="p-3 flex flex-col gap-3">
                  <h3 className="body-4 text-grey-700 text-justify">
                    {card.title}
                  </h3>
                  <p className="body-3 text-grey-600 text-right leading-6">
                    {card.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <style jsx>{`
          @keyframes fadeSlide {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </div>
    </section>
  );
}
