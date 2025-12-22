// "use client";

// import { useState, useEffect } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { useTheme } from "next-themes";
// import { Icon } from "@iconify/react";
// import { cn } from "@/lib/utils";
// import CustomButton from "@/components/custom-ui/CustomButton";

// interface FooterLink {
//   title: string;
//   href: string;
// }

// interface FooterSection {
//   title: string;
//   links: FooterLink[];
// }

// const FOOTER_SECTIONS: FooterSection[] = [
//   {
//     title: "درباره ما",
//     links: [
//       { title: "درباره ما", href: "/about" },
//       { title: "تماس با ما", href: "/contact" },
//       { title: "مشتریان", href: "/customers" },
//       { title: "فرصت‌های شغلی", href: "/careers" },
//     ],
//   },
//   {
//     title: "منابع",
//     links: [
//       { title: "بلاگ", href: "/blog" },
//       { title: "ویدئوهای جامع", href: "/videos" },
//     ],
//   },
//   {
//     title: "راهکارها",
//     links: [
//       { title: "کسب و کارهای کوچک و متوسط (SME/SI)", href: "/solutions/sme" },
//       { title: "بازارگانان حقیقی و حقوقی", href: "/solutions/merchants" },
//       { title: "بنگاه داران", href: "/solutions/business-owners" },
//       { title: "شرکت‌های تولیدی و کارگاهی", href: "/solutions/manufacturing" },
//       { title: "صنایع فولادی", href: "/solutions/steel" },
//       { title: "هوشمند سازی صنایع", href: "/solutions/smartification" },
//     ],
//   },
//   {
//     title: "محصولات",
//     links: [
//       { title: "انبار تعدادی", href: "/products/inventory" },
//       { title: "صدرا", href: "/products/sadra" },
//       { title: "آهن افزار", href: "/products/ahanafzar" },
//       { title: "سامانه مودیان", href: "/products/moadian" },
//     ],
//   },
// ];

// const SOCIAL_LINKS = [
//   { name: "Twitter", icon: "iconoir:twitter", href: "#" },
//   { name: "YouTube", icon: "hugeicons:youtube", href: "#" },
//   { name: "Telegram", icon: "hugeicons:telegram", href: "#" },
//   { name: "LinkedIn", icon: "simple-line-icons:social-linkedin", href: "#" },
//   { name: "Facebook", icon: "iconoir:facebook", href: "#" },
//   { name: "Instagram", icon: "hugeicons:instagram", href: "#" },
// ];

// const FOOTER_BOTTOM_LINKS = [
//   { title: "پرسش‌های متداول", href: "/faq" },
//   { title: "نقشه سایت", href: "/sitemap" },
//   { title: "قوانین و شرایط استفاده", href: "/terms" },
// ];

// export default function Footer() {
//   const { resolvedTheme } = useTheme();
//   const isDark = resolvedTheme === "dark";
//   const [showBackToTop, setShowBackToTop] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setShowBackToTop(window.scrollY > 400);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <footer className="relative w-full mt-auto">
//       {/* End Banner Section - matches Figma: absolute, width 1920px, height 322px, bottom 590px */}
//       <div className="relative w-full h-[322px] ">
//         {/* Background Image */}
//         <div className="absolute inset-0 w-full h-full pointer-events-none">
//           <Image
//             src={
//               isDark
//                 ? "/images/section/footer/footer-backgrounddark.svg"
//                 : "/images/section/footer/footer-backgroundlight.svg"
//             }
//             alt="Footer Banner Background"
//             fill
//             className="object-cover object-center"
//             priority={false}
//           />
//         </div>

//         {/* Title Section - matches Figma: width 672px, height 114px, centered, gap 20px */}
//         <div className="relative z-10 flex flex-col items-center gap-5 w-full max-w-[672px] mx-auto pt-[60px] px-4">
//           {/* Main Title - matches Figma: H1, 36px, font-weight 600, line-height 56px, white, centered */}
//           <h1 className="text-[36px] font-semibold leading-[56px] text-white text-center w-full h-14">
//             از حسابداری ساده تا{" "}
//             <span className="text-secondary-main">هوش مصنوعی صنعتی</span>
//           </h1>

//           {/* Subtitle - matches Figma: 24px, font-weight 400, line-height 38px, white, centered */}
//           <p className="text-2xl font-normal leading-[38px] text-white text-center w-full h-[38px]">
//             راهکارهای نرم‌افزاری اختصاصی برای صنعت آهن و فولاد
//           </p>
//         </div>

//         {/* Button Section - matches Figma: width 178px, height 48px, centered, top 214px */}
//         <div className="relative z-10 flex justify-center items-center mt-[60px] px-4">
//           <button className="w-[178px] h-12 px-5 py-[14px] bg-[#EF7C00] rounded-xl flex items-center justify-center text-white body-3 font-medium hover:bg-[#EF7C00]/90 transition-colors">
//             مشاهده دمو رایگان
//           </button>
//         </div>
//       </div>

//       {/* Footer Container - matches Figma: flex-col, items-center, gap-60px, height-590px */}
//       <div className="relative z-10 flex flex-col items-center gap-[60px] w-full py-0 min-h-[590px]">
//         {/* Start Section - matches Figma: flex-row, justify-between, padding 18px 252px, height 80px, bg #FAFAF9, border #D2D5DB */}
//         <div className="w-full bg-background-100 border-t border-b border-[#D2D5DB]">
//           <div className="w-full max-w-[1416px] mx-auto px-4 md:px-6 lg:px-8 ">
//             <div className="flex w-full justify-between items-center py-[18px] h-20">
//               {/* Logo - matches Figma: 155px width, 44px height */}
//               <Link
//                 href="/"
//                 aria-label="صفحه اصلی صدرا"
//                 className="flex  items-center gap-2 w-[155px] h-11"
//               >
//                 {isDark ? (
//                   <Image
//                     alt="لوگو صدرا"
//                     src="/images/hero/logo-dark.svg"
//                     width={65}
//                     height={44}
//                     priority
//                     className="w-[65px] h-11"
//                   />
//                 ) : (
//                   <Image
//                     alt="لوگو صدرا"
//                     src="/images/hero/Logo-1.svg"
//                     width={65}
//                     height={44}
//                     priority
//                     className="w-[65px] h-11"
//                   />
//                 )}
//                 {/* <div className="w-[82px] h-[14px] bg-primary-main rounded" /> */}
//                 <p className="text-primary-main body-4 font-medium">
//                   صدرا افزارمانا
//                 </p>
//               </Link>

//               {/* Back to Top Button - matches Figma: 169px width, 40px height, border 1.5px #273F70, rounded-xl */}
//               <CustomButton
//                 onClick={scrollToTop}
//                 variant="outline"
//                 size="md"
//                 icon={<Icon icon="mingcute:up-fill" width="24" height="24" />}
//                 iconPosition="left"
//               >
//                 بازگشت به بالا
//               </CustomButton>
//             </div>
//           </div>
//         </div>

//         {/* Content Section - matches Figma: flex-row, gap-144px, width 1414px, height 308px */}
//         <div className="w-full max-w-[1416px] mx-auto px-4 md:px-6 lg:px-8">
//           <div className="flex flex-col lg:flex-row-reverse items-start lg:items-center gap-0 lg:gap-[144px] min-h-[308px]">
//             {/* Navigation Columns - matches Figma: gap-71px, width 936px */}
//             <div className="flex flex-row-reverse justify-between items-start gap-[71px] w-full lg:w-[936px] flex-wrap">
//               {FOOTER_SECTIONS.map((section, index) => (
//                 <div
//                   key={section.title}
//                   className={cn(
//                     "flex flex-col items-end gap-6",
//                     index === 2 && "w-[240px]", // Solutions column
//                     index !== 2 && "w-[120px]" // Other columns
//                   )}
//                 >
//                   {/* Title - matches Figma: Body 4, 14px, font-weight 500, line-height 24px, height 24px */}
//                   <h4 className="body-4 text-primary-main font-medium w-full text-right h-6 leading-6">
//                     {section.title}
//                   </h4>

//                   {/* Options - matches Figma: gap-16px */}
//                   <div className="flex flex-col items-end gap-4 w-full">
//                     {section.links.map((link) => (
//                       <div
//                         key={link.href}
//                         className="flex flex-col items-end gap-0.5 w-full"
//                       >
//                         {/* Link - matches Figma: Body 3, 14px, font-weight 400, line-height 24px, color #4D5461, height 24px */}
//                         <Link
//                           href={link.href}
//                           className="body-3 text-grey-600 hover:text-primary-main transition-colors text-right w-full h-6 leading-6"
//                         >
//                           {link.title}
//                         </Link>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Contact Info Section - matches Figma: width 334px, height 294px */}
//             <div className="flex flex-col justify-between items-start gap-4 w-full lg:w-[334px] lg:shrink-0 min-h-[294px]">
//               {/* Social Media and Contact - matches Figma: gap-32px */}
//               <div className="flex flex-col items-start gap-8 w-full">
//                 {/* Social Media - matches Figma: gap-12px, width 204px, height 24px */}
//                 <div className="flex  items-center  gap-3 w-[204px] h-6">
//                   {SOCIAL_LINKS.map((social) => (
//                     <Link
//                       key={social.name}
//                       href={social.href}
//                       aria-label={social.name}
//                       className="w-6 h-6 text-primary-main hover:text-secondary-main transition-colors"
//                     >
//                       <Icon icon={social.icon} width={24} height={24} />
//                     </Link>
//                   ))}
//                 </div>

//                 {/* Contact Data - matches Figma: gap-16px, width 334px */}
//                 <div className="flex flex-col items-end gap-4 w-full">
//                   {/* Phone - matches Figma: height 24px */}
//                   <div className="flex flex-row-reverse justify-end items-center gap-2 w-full h-6">
//                     <span className="body-3 text-grey-600 text-right">
//                       ۰۲۱-۴۳۰۰۰۸۴۳
//                     </span>
//                     <Icon
//                       icon="hugeicons:calling"
//                       width={20}
//                       height={20}
//                       className="text-primary-main shrink-0"
//                     />
//                   </div>

//                   {/* Email - matches Figma: height 24px */}
//                   <div className="flex flex-row-reverse justify-end items-center gap-2 w-full h-6">
//                     <span className="body-3 text-grey-600 text-right">
//                       info@sadraafzar.com
//                     </span>
//                     <Icon
//                       icon="weui:email-outlined"
//                       width={20}
//                       height={20}
//                       className="text-primary-main shrink-0"
//                     />
//                   </div>

//                   {/* Address - matches Figma: height 48px */}
//                   <div className="flex flex-row-reverse justify-end items-start gap-2 w-full min-h-[48px]">
//                     <span className="body-3 text-grey-600 text-right leading-6 flex-1">
//                       تهران، سهروردی شمالی، خیابان خرمشهر، جنب پمپ بنزین، پلاک
//                       ۸۸، طبقه ۳
//                     </span>
//                     <Icon
//                       icon="fluent:location-16-regular"
//                       width={20}
//                       height={20}
//                       className="text-primary-main shrink-0 mt-1"
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* Trust Badges - matches Figma: gap-20px, each 128px width, 40px height */}
//               <div className="flex justify-center items-center  gap-5 w-full lg:w-auto">
//                 {/* Neshan Badge - matches Figma: padding 6px 13px, bg #0F2A60, rounded-lg */}
//                 <div
//                   className="bg-primary-main rounded-lg px-[13px] py-[6px] flex
//                  items-center justify-center gap-1 h-10 w-[128px] shrink-0"
//                 >
//                   <Image
//                     width={35}
//                     height={35}
//                     src={"/images/section/footer/nemadetemad.png"}
//                     alt="nemad-etemad"
//                   />
//                   <div className="flex flex-col justify-center items-center">
//                     <p className="text-white-main text-[8px]  ">نماد اعتماد</p>
//                     <p className="text-white-main font-extrabold text-[14px] ">
//                       الکترونیک
//                     </p>
//                   </div>
//                 </div>

//                 {/* Enamad Badge - matches Figma: padding 6px 13px, bg #0F2A60, rounded-lg */}
//                 <div
//                   className="bg-primary-main rounded-lg px-[13px] py-[6px] flex
//                  items-center justify-center gap-1 h-10 w-[128px] shrink-0"
//                 >
//                   <Image
//                     width={35}
//                     height={35}
//                     src={"/images/section/footer/neshanmeli.png"}
//                     alt="nemad-etemad"
//                   />
//                   <div className="flex flex-col justify-center items-start">
//                     <p className="text-white-main text-[8px]  ">نشان ملی</p>
//                     <p className="text-white-main font-extrabold text-[14px] ">
//                       ثبت
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* End Section - matches Figma: padding 26px 252px, height 82px, bg #FAFAF9, border #D2D5DB */}
//         <div className="w-full bg-background-100 border-t border-[#D2D5DB]">
//           <div className="w-full max-w-[1416px] mx-auto px-4 md:px-6 lg:px-8 ">
//             <div
//               className="flex md:flex-row-reverse justify-between items-center
//              gap-4 md:gap-[603px] py-[26px] min-h-[82px]"
//             >
//               {/* Footer Bottom Links - matches Figma: gap-20px, height 30px */}
//               <div
//                 className="flex  items-center gap-5 flex-wrap
//                justify-center md:justify-start"
//               >
//                 {FOOTER_BOTTOM_LINKS.map((link) => (
//                   <div
//                     key={link.href}
//                     className="flex items-end gap-0.5 border-b-5 border-background-50 "
//                   >
//                     <Link
//                       href={link.href}
//                       className="body-3 text-grey-600 hover:text-primary-main transition-colors text-right h-6 leading-6"
//                     >
//                       {link.title}
//                     </Link>
//                   </div>
//                 ))}
//               </div>

//               {/* Copyright - matches Figma: Body 3, 14px, line-height 24px, color #4D5461 */}
//               <p className="body-3 text-grey-600 text-center md:text-right whitespace-nowrap">
//                 تمام حقوق مادی و معنوی این وبسایت متعلق به شرکت صدرا افزار است.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";
import CustomButton from "@/components/custom-ui/CustomButton";

interface FooterLink {
  title: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

const FOOTER_SECTIONS: FooterSection[] = [
  {
    title: "درباره ما",
    links: [
      { title: "درباره ما", href: "/about" },
      { title: "تماس با ما", href: "/contact" },
      { title: "مشتریان", href: "/customers" },
      { title: "فرصت‌های شغلی", href: "/careers" },
    ],
  },
  {
    title: "منابع",
    links: [
      { title: "بلاگ", href: "/blog" },
      { title: "ویدئوهای جامع", href: "/videos" },
    ],
  },
  {
    title: "راهکارها",
    links: [
      { title: "کسب و کارهای کوچک و متوسط (SME/SI)", href: "/solutions/sme" },
      { title: "بازارگانان حقیقی و حقوقی", href: "/solutions/merchants" },
      { title: "بنگاه داران", href: "/solutions/business-owners" },
      { title: "شرکت‌های تولیدی و کارگاهی", href: "/solutions/manufacturing" },
      { title: "صنایع فولادی", href: "/solutions/steel" },
      { title: "هوشمند سازی صنایع", href: "/solutions/smartification" },
    ],
  },
  {
    title: "محصولات",
    links: [
      { title: "انبار تعدادی", href: "/products/inventory" },
      { title: "صدرا", href: "/products/sadra" },
      { title: "آهن افزار", href: "/products/ahanafzar" },
      { title: "سامانه مودیان", href: "/products/moadian" },
    ],
  },
];

const SOCIAL_LINKS = [
  { name: "Twitter", icon: "iconoir:twitter", href: "#" },
  { name: "YouTube", icon: "hugeicons:youtube", href: "#" },
  { name: "Telegram", icon: "hugeicons:telegram", href: "#" },
  { name: "LinkedIn", icon: "simple-line-icons:social-linkedin", href: "#" },
  { name: "Facebook", icon: "iconoir:facebook", href: "#" },
  { name: "Instagram", icon: "hugeicons:instagram", href: "#" },
];

const FOOTER_BOTTOM_LINKS = [
  { title: "پرسش‌های متداول", href: "/FAQ" },
  { title: "نقشه سایت", href: "/sitemap" },
  { title: "قوانین و شرایط استفاده", href: "/terms-of-service" },
];

export default function Footer({
  hideBanner = false,
  buttontext = "مشاهده دمو رایگان",
}: {
  hideBanner?: boolean;
  buttontext?: string;
}) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [openSections, setOpenSections] = useState<string[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleSection = (title: string) => {
    setOpenSections((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  const isSectionOpen = (title: string) => openSections.includes(title);

  return (
    <footer className="relative w-full mt-auto">
      {/* End Banner Section - Responsive heights and padding */}
      {!hideBanner && (
        <div className="relative w-full h-[220px] sm:h-[240px] md:h-[260px] lg:h-[280px] xl:h-[300px] 2xl:h-[322px]">
          {/* Background Image */}
          <div className="absolute inset-0 w-full h-full pointer-events-none">
            <Image
              src={
                isDark
                  ? "/images/section/footer/footer-backgrounddark.svg"
                  : "/images/section/footer/footer-backgroundlight.svg"
              }
              alt="Footer Banner Background"
              fill
              className="object-cover object-center"
              priority={false}
            />
          </div>

          {/* Title Section - Responsive sizing and spacing */}
          <div
            className="relative z-10 flex flex-col items-center gap-3 sm:gap-4 md:gap-5 w-full max-w-[90%] sm:max-w-[540px] 
          md:max-w-[600px] lg:max-w-[640px] xl:max-w-[715px] mx-auto pt-8 sm:pt-10 md:pt-12 lg:pt-14 xl:pt-[60px] px-4"
          >
            {/* Main Title - Responsive font sizes */}
            <h1 className="text-xl sm:text-2xl md:text-[28px] lg:text-[32px] xl:text-[36px] font-semibold leading-tight sm:leading-[32px] md:leading-[40px] lg:leading-[48px] xl:leading-[56px] text-white text-center w-full">
              از حسابداری ساده تا{" "}
              <span className="text-secondary-main">هوش مصنوعی صنعتی</span>
            </h1>

            {/* Subtitle - Responsive font sizes */}
            <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-normal leading-snug sm:leading-6 md:leading-7 lg:leading-8 xl:leading-[38px] text-white text-center w-full">
              راهکارهای نرم‌افزاری اختصاصی برای صنعت آهن و فولاد
            </p>
          </div>

          {/* Button Section - Responsive sizing and positioning */}
          <div className="relative z-10 flex justify-center items-center mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-[60px] px-4">
            <CustomButton
              variant="secondaryFilled"
              size="gi"
              className="btn-shine"
              // className="w-[140px] sm:w-[150px] btn-shine md:w-[160px] lg:w-[170px] xl:w-[178px] h-10 sm:h-11 md:h-12 px-4 sm:px-5 py-2 sm:py-[14px] bg-[#EF7C00] rounded-lg sm:rounded-xl flex items-center justify-center text-white text-sm sm:text-base md:body-3 font-medium hover:bg-[#EF7C00]/90 transition-colors"
            >
              {buttontext ? buttontext : "مشاهده دمو رایگان"}
            </CustomButton>
          </div>
        </div>
      )}

      {/* Footer Container - Responsive gap and min-height */}
      <div className="relative z-10 flex flex-col items-center gap-8 sm:gap-10 md:gap-12 lg:gap-14 xl:gap-[60px] w-full py-0 min-h-[400px] sm:min-h-[450px] md:min-h-[500px] lg:min-h-[540px] xl:min-h-[590px]">
        {/* Start Section - Responsive padding and layout - MATCHES NAVBAR WIDTH */}
        <div className="w-full bg-background-100 border-t border-b border-[#D2D5DB]">
          <div className="w-full max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="flex flex-col sm:flex-row w-full justify-between items-center py-3 sm:py-4 md:py-[18px] gap-3 sm:gap-0 min-h-[64px] sm:min-h-[72px] md:min-h-20">
              {/* Logo - Responsive sizing */}
              <Link
                href="/"
                aria-label="صفحه اصلی صدرا"
                className="flex items-center gap-1.5 sm:gap-2 w-auto sm:w-[140px] md:w-[150px] lg:w-[155px]"
              >
                {isDark ? (
                  <Image
                    alt="لوگو صدرا"
                    src="/images/hero/logo-dark.svg"
                    width={65}
                    height={44}
                    priority
                    className="w-[50px] h-[34px] sm:w-[55px] sm:h-[38px] md:w-[60px] md:h-[40px] lg:w-[65px] lg:h-11"
                  />
                ) : (
                  <Image
                    alt="لوگو صدرا"
                    src="/images/hero/Logo-1.svg"
                    width={65}
                    height={44}
                    priority
                    className="w-[50px] h-[34px] sm:w-[55px] sm:h-[38px] md:w-[60px] md:h-[40px] lg:w-[65px] lg:h-11"
                  />
                )}
                <p className="text-primary-main text-xs sm:text-sm md:body-4 font-medium">
                  صدرا افزارمانا
                </p>
              </Link>

              {/* Back to Top Button - Responsive sizing */}
              <div className="w-auto">
                <CustomButton
                  onClick={scrollToTop}
                  variant="outline"
                  size="md"
                  icon={
                    <Icon
                      icon="mingcute:up-fill"
                      width="20"
                      height="20"
                      className="sm:w-6 sm:h-6"
                    />
                  }
                  iconPosition="left"
                  className="text-xs sm:text-sm md:text-base h-9 sm:h-10 md:h-10 px-3 sm:px-4"
                >
                  بازگشت به بالا
                </CustomButton>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section - Responsive layout and spacing - MATCHES NAVBAR WIDTH */}
        <div className="w-full max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto max-sm:px-4 ">
          <div className="flex flex-col lg:flex-row-reverse items-start justify-between ">
            {/* Navigation Columns - Responsive grid and gap WITH ACCORDION */}
            <div className="w-full lg:w-auto lg:flex lg:flex-row-reverse lg:gap-12 xl:gap-[71px]">
              {/* Mobile/Tablet/MD: Accordion Layout (below lg) */}
              <div className="flex flex-col gap-4 lg:hidden w-full">
                {FOOTER_SECTIONS.map((section, index) => (
                  <div
                    key={section.title}
                    className="border-b border-grey-200 pb-4 last:border-b-0"
                  >
                    {/* Accordion Header */}
                    <button
                      onClick={() => toggleSection(section.title)}
                      className="flex justify-between items-center w-full text-right"
                    >
                      <Icon
                        icon="iconamoon:arrow-down-2"
                        width={20}
                        height={20}
                        className={cn(
                          "text-primary-main transition-transform duration-300",
                          isSectionOpen(section.title) && "rotate-180"
                        )}
                      />
                      <h4 className="text-sm font-medium text-primary-main">
                        {section.title}
                      </h4>
                    </button>

                    {/* Accordion Content */}
                    <div
                      className={cn(
                        "overflow-hidden transition-all duration-300 ease-in-out",
                        isSectionOpen(section.title)
                          ? "max-h-[500px] opacity-100 mt-4"
                          : "max-h-0 opacity-0"
                      )}
                    >
                      <div className="flex flex-col items-end gap-3 w-full">
                        {section.links.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            className="text-xs text-grey-600 hover:text-primary-main transition-colors text-right w-full leading-5"
                          >
                            {link.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop: Regular Grid Layout (lg and above) */}
              <div className="hidden lg:flex lg:flex-row-reverse lg:gap-5 xl:gap-[71px]">
                {FOOTER_SECTIONS.map((section, index) => (
                  <div
                    key={section.title}
                    className={cn(
                      "flex flex-col items-end gap-6",
                      index === 2 && "lg:w-[200px] xl:w-[240px]",
                      index !== 2 && "lg:w-[100px] xl:w-[120px]"
                    )}
                  >
                    {/* Title */}
                    <h4 className="body-4 text-primary-main font-medium w-full text-right leading-6">
                      {section.title}
                    </h4>

                    {/* Options */}
                    <div className="flex flex-col items-end gap-4 w-full">
                      {section.links.map((link) => (
                        <div
                          key={link.href}
                          className="flex flex-col items-end gap-0.5 w-full"
                        >
                          {/* Link */}
                          <Link
                            href={link.href}
                            className="body-3 text-grey-600 hover:text-primary-main transition-colors text-right w-full leading-6"
                          >
                            {link.title}
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info Section - Responsive width and spacing */}
            <div
              className="flex flex-col justify-between items-start gap-3 sm:gap-4 w-full lg:w-[280px]
             xl:w-[320px] 2xl:w-[334px] lg:shrink-0 order-first lg:order-last"
            >
              {/* Social Media and Contact - Responsive gap */}
              <div className="flex flex-col items-start sm:items-end lg:items-start gap-6 sm:gap-7 md:gap-8 w-full">
                {/* Social Media - Responsive sizing and gap */}
                <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 w-auto sm:w-[180px] md:w-[200px] lg:w-[204px]">
                  {SOCIAL_LINKS.map((social) => (
                    <Link
                      key={social.name}
                      href={social.href}
                      aria-label={social.name}
                      className="w-5 h-5 sm:w-6 sm:h-6 text-primary-main hover:text-secondary-main transition-colors"
                    >
                      <Icon icon={social.icon} width="100%" height="100%" />
                    </Link>
                  ))}
                </div>

                {/* Contact Data - Responsive gap */}
                <div className="flex flex-col items-end gap-3 sm:gap-3.5 md:gap-4 w-full">
                  {/* Phone - Responsive sizing */}
                  <div className="flex flex-row-reverse justify-end items-center gap-1.5 sm:gap-2 w-full">
                    <span className="text-xs sm:text-sm md:body-3 text-grey-600 text-right">
                      ۰۲۱-۴۳۰۰۰۸۴۳
                    </span>
                    <Icon
                      icon="hugeicons:calling"
                      width={18}
                      height={18}
                      className="sm:w-5 sm:h-5 text-primary-main shrink-0"
                    />
                  </div>

                  {/* Email - Responsive sizing */}
                  <div className="flex flex-row-reverse justify-end items-center gap-1.5 sm:gap-2 w-full">
                    <span className="text-xs sm:text-sm md:body-3 text-grey-600 text-right">
                      info@sadraafzar.com
                    </span>
                    <Icon
                      icon="weui:email-outlined"
                      width={18}
                      height={18}
                      className="sm:w-5 sm:h-5 text-primary-main shrink-0"
                    />
                  </div>

                  {/* Address - Responsive sizing */}
                  <div className="flex flex-row-reverse justify-end items-start gap-1.5 sm:gap-2 w-full">
                    <span className="text-xs sm:text-sm md:body-3 text-grey-600 text-right leading-5 sm:leading-6 flex-1">
                      تهران، سهروردی شمالی، خیابان خرمشهر، جنب پمپ بنزین، پلاک
                      ۸۸، طبقه ۳
                    </span>
                    <Icon
                      icon="fluent:location-16-regular"
                      width={18}
                      height={18}
                      className="sm:w-5 sm:h-5 text-primary-main shrink-0 mt-0.5 sm:mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* Trust Badges - Responsive sizing and gap */}
              <div className="flex justify-center sm:justify-start lg:justify-center items-center gap-3 sm:gap-4 md:gap-5 w-full lg:w-auto">
                {/* Neshan Badge */}
                <div className="bg-primary-main rounded-md sm:rounded-lg px-2 sm:px-[13px] py-1 sm:py-[6px] flex items-center justify-center gap-0.5 sm:gap-1 h-8 sm:h-9 md:h-10 w-[100px] sm:w-[115px] md:w-[128px] shrink-0">
                  <Image
                    width={28}
                    height={28}
                    src={"/images/section/footer/nemadetemad.png"}
                    alt="nemad-etemad"
                    className="sm:w-[30px] sm:h-[30px] md:w-[35px] md:h-[35px]"
                  />
                  <div className="flex flex-col justify-center items-center">
                    <p className="text-white-main text-[6px] sm:text-[7px] md:text-[8px]">
                      نماد اعتماد
                    </p>
                    <p className="text-white-main font-extrabold text-[10px] sm:text-[12px] md:text-[14px]">
                      الکترونیک
                    </p>
                  </div>
                </div>

                {/* Enamad Badge */}
                <div className="bg-primary-main rounded-md sm:rounded-lg px-2 sm:px-[13px] py-1 sm:py-[6px] flex items-center justify-center gap-0.5 sm:gap-1 h-8 sm:h-9 md:h-10 w-[100px] sm:w-[115px] md:w-[128px] shrink-0">
                  <Image
                    width={28}
                    height={28}
                    src={"/images/section/footer/neshanmeli.png"}
                    alt="nemad-etemad"
                    className="sm:w-[30px] sm:h-[30px] md:w-[35px] md:h-[35px]"
                  />
                  <div className="flex flex-col justify-center items-start">
                    <p className="text-white-main text-[6px] sm:text-[7px] md:text-[8px]">
                      نشان ملی
                    </p>
                    <p className="text-white-main font-extrabold text-[10px] sm:text-[12px] md:text-[14px]">
                      ثبت
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* End Section - Responsive padding and layout - MATCHES NAVBAR WIDTH */}
        <div className="w-full bg-background-100 border-t border-[#D2D5DB]">
          <div className="w-full max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="flex flex-col md:flex-row-reverse justify-between items-center gap-4 sm:gap-5 md:gap-8 lg:gap-12 xl:gap-[530px] py-4 sm:py-5 md:py-[26px] min-h-[72px] sm:min-h-[78px] md:min-h-[82px]">
              {/* Footer Bottom Links - Responsive gap and layout */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 md:gap-5 justify-center md:justify-start">
                {FOOTER_BOTTOM_LINKS.map((link) => (
                  <div
                    key={link.href}
                    className="flex items-end gap-0.5 border-b-2 sm:border-b-[3px] md:border-b-[5px] border-background-50"
                  >
                    <Link
                      href={link.href}
                      className="text-xs sm:text-sm md:body-3 text-grey-600 hover:text-primary-main transition-colors text-right leading-5 sm:leading-6"
                    >
                      {link.title}
                    </Link>
                  </div>
                ))}
              </div>

              {/* Copyright - Responsive font size */}
              <p className="text-xs sm:text-sm md:body-3 text-grey-600 text-center md:text-right">
                تمام حقوق مادی و معنوی این وبسایت متعلق به شرکت صدرا افزار است.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
