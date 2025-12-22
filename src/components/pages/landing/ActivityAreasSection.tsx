"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { CustomButton } from "@/components/custom-ui";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useResponsiveAnimation } from "@/hooks/useResponsiveAnimation";

// Menu items data
interface MenuItem {
  id: string;
  title: string;
  icon: string;
}

// Content data for each menu item
interface ContentData {
  title: string;
  description: string;
  features: string[];
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: "financial",
    title: "مدیریت مالی",
    icon: "hugeicons:chart-02",
  },
  {
    id: "Commerce",
    title: "بازرگانی",
    icon: "mingcute:house-2-line",
  },
  {
    id: "warehouse",
    title: "لجستیک (انبار)",
    icon: "streamline-ultimate:warehouse-storage-2",
  },
  {
    id: "humanResources",
    title: "منابع انسانی (HRMs)",
    icon: "octicon:people-24",
  },
  {
    id: "crm",
    title: "اتوماسیون و CRM",
    icon: "iconoir:pc-check",
  },
  {
    id: "Production",
    title: "حوزه تولید و عملیات",
    icon: "tabler:settings-bolt",
  },
  {
    id: "ai",
    title: "هوش مصنوعی",
    icon: "hugeicons:ai-brain-03",
  },
  {
    id: "plug",
    title: "اتصال به سامانه‌ها",
    icon: "hugeicons:plug-socket",
  },
];

const CONTENT_DATA: Record<string, ContentData> = {
  financial: {
    title: "مدیریت مالی",
    description: `خدمات مدیریت مالی در صدراافزار مانا با هدف کنترل یکپارچه جریان‌های مالی سازمان طراحی شده و شامل مدیریت حسابداری، خزانه‌داری، 
    دریافت و پرداخت، اسناد هزینه، حقوق و دستمزد، دارایی‌های ثابت، گردش نقدی و 
    ثبت خودکار رویدادهای مالی است. این مجموعه با اتصال کامل به بخش‌های بازرگانی، 
    انبار و تولید، تمامی داده‌های عملیاتی را به صورت خودکار در سیستم مالی ثبت کرده و 
    خطاهای انسانی را کاهش می‌دهد. امکان مدیریت چندین شرکت و شعبه، کنترل اسناد چندارزی، 
    ایمن‌سازی گردش عملیات، گزارش‌گیری مدیریتی و اتصال به سامانه‌هایی مانند سامانه مودیان 
    و پایانه فروش نیز از ویژگی‌های اصلی این خدمت است. در کنار امکانات عمومی، قابلیت‌های
     مالی مرتبط با عملیات صنایع فولاد ـ شامل ثبت خودکار هزینه‌های فرآوری، مدیریت کارمزدها
     و تحلیل بهای تمام‌شده ـ به‌صورت اختیاری و بر اساس نیاز سازمان قابل فعال‌سازی است.`,
    features: [
      "حسابداری و گزارش‌دهی مالی",
      "خزانه‌داری، دریافت و پرداخت",
      "حقوق و دستمزد و کنترل منابع انسانی مالی",
      "دارایی‌های ثابت و استهلاک",
      "بهای تمام‌شده و تحلیل سودآوری",
      "اتصال به سامانه مودیان و سیستم‌های قانونی",
    ],
  },
  // Add more content data as needed
  Commerce: {
    title: "بازرگانی",
    description: `خدمات مدیریت بازرگانی در صدراافزار مانا
     مجموعه‌ای یکپارچه برای سامان‌دهی فرآیندهای خرید، فروش، سفارش‌گیری، قراردادها،
     پروفرم‌های فروش، اعلام بار، کنترل عملیات تحویل و مدیریت اسناد تجاری ارائه 
    می‌دهد. این حوزه با اتصال همزمان به مالی، انبارداری و تدارکات، جریان کالا
     و مسیر تجاری سازمان را شفاف و قابل ردیابی کرده و تمامی رویدادهای مرتبط
     را به صورت خودکار در سیستم‌های دیگر منعکس می‌کند. در کنار قابلیت‌های
     عمومی بازرگانی، امکان فعال‌سازی ابزارهای تخصصی برای کسب‌وکارهای فعال
     در آهن و فولاد نیز وجود دارد؛ از جمله مدیریت قراردادهای کمیسیونی
    ، قراردادهای تولید امانی، کنترل باسکول، محاسبه کارمزد خدمات برش 
    و مدیریت بارهای سنگین. این ساختار انعطاف‌پذیر باعث می‌شود سیستم
     بازرگانی بتواند خود را با مدل تجاری هر سازمان هماهنگ کرده
     و کنترل یکپارچه‌ای بر زنجیره تأمین و فروش ایجاد کند.`,
    features: [
      "مدیریت فروش و ثبت سفارش",
      "مدیریت خرید و تأمین",
      "قراردادها و عملیات تجاری",
      "اعلام بار، حمل‌ونقل و عملیات تحویل",
      "یکپارچگی با انبارداری و مالی",
      "قابلیت‌های پیشرفته برای صنایع فولاد",
    ],
  },
  warehouse: {
    title: "لجستیک (انبار)",
    description: `خدمات مدیریت لجستیک و انبارداری در صدراافزار مانا به‌گونه‌ای طراحی شده‌اند
     که جریان ورود، خروج و جابه‌جایی کالا را در سطح سازمان هوشمند، دقیق
     و قابل ردیابی کنند. این سامانه امکان مدیریت چند انبار، کنترل موجودی
     لحظه‌ای، ثبت رسید و حواله، مدیریت کالاهای امانی، ردیابی سری
     ساخت/پارت‌نامبر، کنترل نقطه سفارش و مدیریت موجودی به تفکیک
     ویژگی‌ها را فراهم می‌کند. یکپارچگی کامل با سیستم‌های بازرگانی،
     مالی، تدارکات و تولید باعث می‌شود تمامی عملیات انبار به صورت
     خودکار با اسناد سازمان هماهنگ شود و از ثبت‌های تکراری یا خطاهای
     انسانی جلوگیری گردد. علاوه بر امکانات عمومی، ابزارهای تخصصی
     موردنیاز صنایع آهن و فولاد—مانند اتصال به باسکول، کنترل وزن‌کشی،
     مدیریت کویل و محموله‌های سنگین—به‌صورت اختیاری قابل فعال‌سازی بوده
     و قابلیت‌های لجستیک را برای این صنایع پیشرفته‌تر می‌کنند.`,
    features: [
      "مدیریت موجودی و عملیات انبار",
      "لجستیک ورودی و خروجی",
      "کنترل کیفیت و بازرسی کالا",
      "یکپارچگی با بازرگانی و تولید",
      "ابزارهای کنترلی و ردیابی پیشرفته",
      "قابلیت‌های تخصصی صنعت فولاد",
    ],
  },
  humanResources: {
    title: `منابع انسانی (HRMs)`,
    description: `خدمات مدیریت منابع انسانی در صدراافزار مانا با هدف بهینه‌سازی فرآیندهای اداری، کنترلی و اطلاعاتی کارکنان طراحی شده و امکان مدیریت یکپارچه پرسنل، قراردادها، حضور و غیاب، احکام کارگزینی، کارکردها، مزایا، ماموریت‌ها و مرخصی‌ها را فراهم می‌کند. این سیستم با اتصال مستقیم به حوزه حقوق و دستمزد و مالی، تمام اطلاعات کارکردی را به‌صورت خودکار منتقل کرده و محاسبات مربوط به حقوق، کسورات و مزایا را بدون ثبت‌های تکراری انجام می‌دهد. وجود داشبوردهای مدیریتی، سوابق کامل پرسنل، هشدارهای هوشمند پایان قراردادها و ابزارهای گزارش‌گیری، این امکان را فراهم می‌سازد که مدیران منابع انسانی بتوانند با دقت و سرعت بیشتری منابع انسانی را برنامه‌ریزی، کنترل و پایش کنند. به‌صورت اختیاری نیز امکان سفارشی‌سازی برای سازمان‌های صنعتی یا شیفت‌محور وجود دارد تا پیچیدگی‌های مربوط به شیفت‌بندی، اضافه‌کار، نوبت‌کاری و عملیات پرفشار تولید به‌طور کامل پشتیبانی شود.`,
    features: [
      "پرونده پرسنلی و اطلاعات سازمانی",
      "حضور و غیاب و مدیریت کارکردها",
      "حقوق، مزایا و احکام کارگزینی",
      "فرآیندهای اداری و گردش کار",
      "داشبوردهای مدیریتی و گزارش‌ها",
      "قابلیت‌های سازمان‌های صنعتی",
    ],
  },
  crm: {
    title: "خدمات اتوماسیون و CRM",
    description: `سامانه اتوماسیون و CRM صدراافزار مانا مجموعه‌ای یکپارچه برای مدیریت ارتباطات داخلی و بیرونی سازمان است که از یک سو گردش‌کارها، مکاتبات، کارتابل‌ها، فرم‌های الکترونیک و فرایندهای سازمانی را دیجیتال می‌کند و از سوی دیگر تمام فعالیت‌های مرتبط با مشتری، فروش، پیگیری‌ها، جلسات، تماس‌ها و فرصت‌های تجاری را در یک مرکز داده واحد متمرکز می‌سازد. بخش اتوماسیون، با فراهم کردن امکان تعریف فرم‌های سفارشی، مدیریت ارجاعات چندمرحله‌ای، بایگانی اسناد، کنترل درخواست‌های اداری و ثبت دقیق رویدادهای داخلی، شفافیت جریان کار را افزایش می‌دهد. بخش CRM نیز، شامل مدیریت کامل سرنخ‌ها، ثبت ارتباطات، تعریف فعالیت‌ها، مدیریت وظایف، پیگیری فروش، ثبت مذاکرات، برنامه‌ریزی جلسات، کمپین‌های ارتباطی، هشدارهای هوشمند پیگیری و امکان تعریف چرخه‌های متعدد فروش است. یکپارچگی عمیق هر دو بخش با بازرگانی، مالی، منابع انسانی و لجستیک باعث می‌شود تمام اطلاعات -از مکاتبات داخلی تا تعاملات مشتری- در یک بستر واحد قابل کنترل باشد و سازمان بتواند بدون ثبت‌های تکراری، فرآیندهای خود را به شکل منسجم و هوشمند مدیریت کند. همچنین قابلیت‌های پیشرفته مانند امتیازدهی مشتریان، مدل‌سازی فرآیندهای اختصاصی فروش، سطوح دسترسی پویا، گزارش‌های تحلیلی و آمار عملکرد فروشندگان، این حوزه را به ابزاری مؤثر برای افزایش بهره‌وری و کیفیت ارتباط با مشتری تبدیل می‌کند.`,
    features: [
      "اتوماسیون سازمانی و گردش مکاتبات",
      "مدیریت سرنخ‌ها و چرخه فروش",
      "مدیریت تعاملات و ارتباطات مشتری",
      "مدیریت فعالیت‌ها و وظایف سازمانی",
      "فرم‌ساز و گردش‌کارهای اختصاصی",
      "گزارش‌های مدیریتی و داشبوردها",
      "یکپارچگی با مالی، بازرگانی و سایر ماژول‌ها",
    ],
  },
  Production: {
    title: "خدمات مدیریت تولید و عملیات",
    description: `خدمات مدیریت تولید و عملیات در صدراافزار مانا با هدف ایجاد کنترل یکپارچه بر چرخه ساخت، جریان مواد و فرآیندهای عملیاتی توسعه داده شده است. این سامانه از تولید مبتنی بر فرمول ساخت (BOM)، تولید بر اساس سفارش مشتری و تولید تبدیلی پشتیبانی می‌کند و امکان مدیریت جامع مواد اولیه، محصولات نیمه‌ساخته و کالای در جریان ساخت را فراهم می‌آورد. ابزارهای هوشمند برنامه‌ریزی احتیاجات مواد (MRP) نیازهای تولید را تحلیل کرده و به مدیریت موجودی و برنامه‌ریزی تأمین کمک می‌کنند. علاوه بر این، کنترل فرآیندهای تولید، ثبت مصرف واقعی و اعلام تولید نهایی، مدیریت گردش مواد و نظارت لحظه‌ای بر توقفات یا تغییرات خط تولید، عملیات را شفاف و قابل ردیابی می‌کند. ماژول بهای تمام‌شده نیز با تحلیل دقیق هزینه‌های مستقیم، غیرمستقیم، ضایعات و مصرف واقعی، امکان محاسبه سودآوری واقعی محصولات یا سفارش‌ها را فراهم می‌سازد. همچنین بخش تعمیر و نگهداری (PM) با برنامه‌ریزی سرویس‌ها، ثبت توقفات و مدیریت وضعیت تجهیزات، از توقف‌های ناگهانی جلوگیری کرده و بهره‌وری خطوط را افزایش می‌دهد. نتیجه این یکپارچگی، سامانه‌ای است که از تعریف BOM تا اجرای دستورکار، از مدیریت مواد تا کنترل عملیات و از برنامه‌ریزی تا اعلام تولید را در یک چرخه دقیق، منظم و قابل اتکا مدیریت می‌کند.`,
    features: [
      "برنامه‌ریزی تولید و احتیاجات مواد (MRP / MPS)",
      "مدیریت BOM و دستورکارهای تولید",
      "مدیریت BOM و دستورکارهای تولید",
      "مدیریت کالاهای در جریان ساخت",
      "تولید تبدیلی و تولید مبتنی بر سفارش",
      "مدیریت خدمات و تولید امانی",
      "بهای تمام‌شده و تحلیل سودآوری",
      "تعمیر و نگهداری تجهیزات (PM)",
      "قابلیت‌های تخصصی صنعت آهن و فولاد ",
    ],
  },
  ai: {
    title: "هوش مصنوعی در نرم‌افزارهای صدرا افزار مانا",
    description: `هوش مصنوعی (AI) به‌عنوان یکی از فناوری‌های پیشرفته، امکان تحلیل داده‌های پیچیده، شناسایی الگوها و ارائه پیش‌بینی‌های دقیق را فراهم می‌کند و به سازمان‌ها کمک می‌کند تا تصمیمات بهینه اتخاذ کرده و فرآیندهای خود را بهبود بخشند. نرم‌افزارهای صدرا افزار مانا با بهره‌گیری از الگوریتم‌های یادگیری ماشین و تحلیل پیشرفته، نظارت بر خط تولید، پیش‌بینی تعمیرات و نگهداری، کنترل کیفیت محصولات، محاسبه لحظه‌ای ضایعات، مدیریت و ردیابی وسایل نقلیه و کارکنان، استخراج خودکار اطلاعات از کارت‌های هویتی، مدیریت تماس‌ها و پشتیبانی مشتریان از طریق چت‌بات‌ها و پاسخگوی هوشمند را امکان‌پذیر می‌کنند. این فناوری‌ها باعث افزایش دقت، سرعت و کارایی در فرآیندهای صنعتی و خدماتی شده و تجربه مشتریان را به‌طور قابل توجهی بهبود می‌بخشند.`,
    features: [
      "نظارت بر خط تولید",
      "پیش‌بینی تعمیرات و نگهداری",
      "کنترل کیفیت و محاسبه ضایعات",
      "مدیریت وسایل نقلیه و لجستیک",
      "مدیریت کارکنان و حضور و غیاب",
      "اتوماسیون اداری و استخراج اطلاعات",
      "مدیریت ارتباط با مشتریان",
    ],
  },
  plug: {
    title: "اتصال به سامانه‌ها در نرم‌افزارهای صدرا افزار مانا",
    description: `نرم‌افزارهای صدرا افزار مانا امکان اتصال مستقیم به سامانه‌های دولتی و تجاری مختلف را فراهم می‌کنند تا تبادل اطلاعات و یکپارچه‌سازی داده‌ها با کمترین خطا و بیشترین سرعت انجام شود. این اتصال‌ها موجب کاهش کار دستی، صرفه‌جویی در زمان و بهینه‌سازی فرآیندهای مالی، بازرگانی و لجستیکی می‌شوند. اطلاعات مرتبط با مالیات، تجارت داخلی و بین‌المللی، مجوزها، خرید و فروش کالا و سایر اسناد رسمی به‌صورت خودکار با سامانه‌های رسمی همگام‌سازی می‌شوند.`,
    features: [
      "اتصال به سامانه مودیان مالیاتی",
      "اتصال به سامانه جامع تجارت",
      "اتصال به سایر سامانه‌ها",
    ],
  },
};

console.log(JSON.stringify(CONTENT_DATA));

export function ActivityAreasSection() {
  const [activeItem, setActiveItem] = useState<string>("financial");
  const currentContent = CONTENT_DATA[activeItem] || CONTENT_DATA.financial;

  // Use parallax on 2xl+, fade-in on smaller screens
  const { ref: parallaxRef } = useResponsiveAnimation({
    parallax: {
      strength: 800,
      maxOffset: 500,
      axis: "y",
      target: "firstChild",
    },
    fadeIn: {
      threshold: 0.1,
      duration: 800,
      delay: 0,
    },
  });

  return (
    <section
      id="activity-areas"
      ref={parallaxRef}
      className={cn(
        "w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-4 py-20 overflow-hidden "
        // isVisible && "animate-scale-bounce"
      )}
    >
      <div>
        {/* Title Section */}
        <div className="flex flex-col items-start gap-5 mb-[45px]">
          <p className="body-3 text-grey-600">حوزه فعالیت ما</p>
          <h2 className="h2 text-right">هر نیاز سازمان شما، یک پاسخ از ما</h2>
        </div>

        {/* Content Area - Two Columns: Buttons at top on mobile, side by side on desktop */}
        <div className="flex flex-col md:flex-row-reverse gap-6">
          {/* Navigation Menu - Top on mobile (2 columns), Right side on desktop (1 column) */}
          <div className="grid grid-cols-2 md:flex md:flex-col gap-3 w-full md:w-[343px] md:shrink-0 order-1 md:order-2">
            {MENU_ITEMS.map((item) => {
              const isActive = activeItem === item.id;
              return (
                <Button
                  key={item.id}
                  onClick={() => setActiveItem(item.id)}
                  variant="clear"
                  className={cn(
                    "flex flex-row-reverse items-center gap-3 px-2 h-12 rounded-xl relative justify-start",
                    isActive
                      ? "bg-secondary-50 border-fill-active"
                      : "hover:bg-grey-50"
                  )}
                >
                  <span className="body-2 text-grey-800 flex-1 text-right">
                    {item.title}
                  </span>
                  <div className="w-7 h-7 shrink-0 flex items-center justify-center relative">
                    <Icon
                      icon={item.icon}
                      width="28"
                      height="28"
                      className="text-grey-700"
                    />
                  </div>
                </Button>
              );
            })}
          </div>

          {/* Content Area - Below buttons on mobile, Left side on desktop */}
          {/* <Card className="flex flex-col items-end gap-10 flex-1 border-0 shadow-none bg-transparent rounded-none py-0 px-4 md:px-10 order-2 md:order-1">
            <CardHeader className="flex flex-col items-end gap-5 w-full px-0 !grid-cols-1 !grid">
              <h4 className="h4 text-right">{currentContent.title}</h4>
              <p className="body-1 text-grey-800 text-right">
                {currentContent.description}
              </p>
            </CardHeader>

            <CardContent className="flex flex-row-reverse flex-wrap justify-center gap-5 w-full px-0">
              {currentContent.features.map((feature, index) => (
                <CustomButton
                  key={index}
                  variant="primaryFilled"
                  className={cn(
                    "w-full md:min-w-[300px] md:grow md:max-w-[309.67px] h-[60px] px-5 py-5 btn-text-lg relative overflow-hidden hover:bg-secondary-main",
                  )}
                >
                  {feature}
                </CustomButton>
              ))}
            </CardContent>
          </Card> */}
          <Card className="flex flex-col items-end gap-10 flex-1 border-0 shadow-none bg-transparent rounded-none py-0 px-4 md:px-10 order-2 md:order-1">
            <div
              key={currentContent.title} // Important: forces re-mount
              className="w-full flex flex-col items-end gap-10 card-animate"
            >
              <CardHeader className="flex flex-col items-end gap-5 w-full px-0 !grid-cols-1 !grid">
                <h4 className="h4 text-right card-title-animate">
                  {currentContent.title}
                </h4>
                <p className="body-1 text-grey-800 text-right card-desc-animate">
                  {currentContent.description}
                </p>
              </CardHeader>

              <CardContent className="flex flex-row-reverse flex-wrap justify-center gap-5 w-full px-0">
                {currentContent.features.map((feature, index) => (
                  <CustomButton
                    key={index}
                    variant="primaryFilled"
                    className={cn(
                      "w-full md:min-w-[300px] md:grow md:max-w-[309.67px] h-[60px] px-5 py-5 btn-text-lg relative overflow-hidden hover:bg-secondary-main",
                      "card-button-animate"
                    )}
                    style={{
                      animationDelay: `${0.3 + index * 0.08}s`,
                    }}
                  >
                    {feature}
                  </CustomButton>
                ))}
              </CardContent>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
