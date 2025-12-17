// "use client";

// import React, { useState } from "react";
// import Image from "next/image";
// import { Icon } from "@iconify/react";
// import { CustomButton } from "@/components/custom-ui";

// interface Review {
//   id: number;
//   quote: string;
//   content: string;
//   organizationName: string;
//   reviewerName: string;
//   reviewerPosition: string;
//   logo: string;
// }

// const CustomerReviewsSection = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   const reviews: Review[] = [
//     {
//       id: 1,
//       quote:
//         "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
//       content:
//         "صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است. صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است. صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است.",
//       organizationName: "نام سازمان",
//       reviewerName: "نام فرد",
//       reviewerPosition: "سمت نظر دهنده",
//       logo: "/images/product-page/customer-logo.png",
//     },
//     {
//       id: 2,
//       quote:
//         "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
//       content:
//         "صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است. صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است.",
//       organizationName: "نام سازمان دوم",
//       reviewerName: "نام فرد دوم",
//       reviewerPosition: "سمت نظر دهنده",
//       logo: "/images/product-page/customer-logo.png",
//     },
//     {
//       id: 3,
//       quote:
//         "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
//       content:
//         "صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است.",
//       organizationName: "نام سازمان سوم",
//       reviewerName: "نام فرد سوم",
//       reviewerPosition: "سمت نظر دهنده",
//       logo: "/images/product-page/customer-logo.png",
//     },
//   ];

//   const handlePrevious = () => {
//     setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
//   };

//   const handleNext = () => {
//     setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
//   };

//   const currentReview = reviews[currentIndex];

//   return (
//     <section className="w-full py-16 md:py-20 lg:py-24">
//       <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-4 2xl:px-0">
//         {/* Container */}
//         <div className="flex flex-col items-start gap-[60px] w-full">
//           {/* Title Section */}
//           <div className="flex flex-col items-end gap-5 w-full">
//             <div className="flex flex-row justify-between items-center gap-5 w-full">
//               <h2 className="text-[28px] font-semibold leading-[44px] text-right text-[#212936] mx-auto">
//                 جمله مشخصه برای نظرات و رضایت مشتریان
//               </h2>
//             </div>
//           </div>

//           {/* Review Card */}
//           <div className="flex flex-col items-end p-10 md:p-12 lg:py-[60px] lg:px-[120px] gap-4 w-full border border-[#2A92E5] rounded-xl">
//             {/* Customer Review Content */}
//             <div className="flex flex-col items-start gap-6 w-full rounded-xl">
//               {/* Quote Icon */}
//               <div className="w-6 h-6">
//                 <Icon
//                   icon="bxs:quote-left"
//                   width={24}
//                   height={24}
//                   className="text-secondary-main shrink-0"
//                 />
//               </div>

//               {/* Quote Text */}
//               <h5 className="w-full text-base font-semibold leading-7 text-right text-[#212936]">
//                 {currentReview.quote}
//               </h5>

//               {/* Review Content */}
//               <p className="w-full text-base font-normal leading-[30px] text-justify text-[#394050]">
//                 {currentReview.content}
//               </p>

//               {/* Divider */}
//               <div className="w-full h-px bg-[#B7BFCF] rotate-180"></div>

//               {/* Bottom Section - Navigation & User Info */}
//               <div className="flex flex-row-reverse justify-between items-center  w-full">
//                 {/* Navigation Buttons */}
//                 <div className="flex flex-row-reverse w-full items-start gap-4 mx-auto">
//                   {/* Previous Button */}
//                   <CustomButton
//                     onClick={handlePrevious}
//                     size="md"
//                     variant="outline"
//                     icon={<Icon icon="ooui:next-rtl" />}
//                   />

//                   {/* Next Button */}
//                   <CustomButton
//                     onClick={handleNext}
//                     size="md"
//                     variant="outline"
//                     icon={<Icon icon="ooui:next-ltr" />}
//                   />
//                 </div>

//                 {/* User Info & Logo */}
//                 <div className="flex flex-row-reverse items-center gap-4 mx-auto relative">
//                   {/* User Name & Position */}
//                   <div className="flex flex-col items-start gap-0.5 w-[271px]">
//                     <p className="w-full text-base font-medium leading-[30px] text-right text-[#394050]">
//                       {currentReview.organizationName}
//                     </p>
//                     <p className="w-full text-sm font-normal leading-6 text-right text-[#4D5461]">
//                       {currentReview.reviewerName} -{" "}
//                       {currentReview.reviewerPosition}
//                     </p>
//                   </div>

//                   {/* Logo */}
//                   <div className="relative w-[65px] h-16 flex-shrink-0">
//                     <Image
//                       src={currentReview.logo}
//                       alt={currentReview.organizationName}
//                       fill
//                       className="object-contain"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CustomerReviewsSection;

"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { CustomButton } from "@/components/custom-ui";

interface Review {
  id: number;
  quote: string;
  content: string;
  organizationName: string;
  reviewerName: string;
  reviewerPosition: string;
  logo: string;
}

const CustomerReviewsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [isAnimating, setIsAnimating] = useState(false);

  const reviews: Review[] = [
    {
      id: 1,
      quote:
        "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
      content:
        "صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است. صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است. صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است.",
      organizationName: "نام سازمان",
      reviewerName: "نام فرد",
      reviewerPosition: "سمت نظر دهنده",
      logo: "/images/product-page/customer-logo.png",
    },
    {
      id: 2,
      quote:
        "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
      content:
        "صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است. صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است.",
      organizationName: "نام سازمان دوم",
      reviewerName: "نام فرد دوم",
      reviewerPosition: "سمت نظر دهنده",
      logo: "/images/product-page/customer-logo.png",
    },
    {
      id: 3,
      quote:
        "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
      content:
        "صنایع فولاد از اهمیت ویژه‌ای در اقتصاد کشور برخوردار است و به دلیل گستردگی فعالیت‌های آن به عنوان یکی از صنایع مادر، نیازمند استفاده از نرم‌افزارهای پیشرفته و یکپارچه در سازمان است.",
      organizationName: "نام سازمان سوم",
      reviewerName: "نام فرد سوم",
      reviewerPosition: "سمت نظر دهنده",
      logo: "/images/product-page/customer-logo.png",
    },
  ];

  const handlePrevious = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection("right");
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
      setIsAnimating(false);
    }, 300);
  };

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection("left");
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
      setIsAnimating(false);
    }, 300);
  };

  const currentReview = reviews[currentIndex];

  return (
    <section className="w-full py-16 md:py-20 lg:py-24">
      <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-4 2xl:px-0">
        {/* Container */}
        <div className="flex flex-col items-start gap-[60px] w-full">
          {/* Title Section */}
          <div className="flex flex-col items-end gap-5 w-full">
            <div className="flex flex-row justify-between items-center gap-5 w-full">
              <h2 className="text-[28px] font-semibold leading-[44px] text-right text-primary-main mx-auto">
                جمله مشخصه برای نظرات و رضایت مشتریان
              </h2>
            </div>
          </div>

          {/* Review Card */}
          <div className="flex flex-col items-end p-10 md:p-12 lg:py-[60px] lg:px-[120px] gap-4 w-full border border-[#2A92E5] rounded-xl overflow-hidden">
            {/* Customer Review Content */}
            <div
              key={currentReview.id}
              className={`flex flex-col items-start gap-6 w-full rounded-xl transition-all duration-300 ease-in-out ${
                isAnimating
                  ? direction === "left"
                    ? "animate-slide-out-left"
                    : "animate-slide-out-right"
                  : "animate-slide-in"
              }`}
            >
              {/* Quote Icon */}
              <div className="w-6 h-6">
                <Icon
                  icon="bxs:quote-left"
                  width={24}
                  height={24}
                  className="text-secondary-main shrink-0"
                />
              </div>

              {/* Quote Text */}
              <h5 className="w-full text-base font-semibold leading-7 text-right text-primary-main">
                {currentReview.quote}
              </h5>

              {/* Review Content */}
              <p className="w-full text-base font-normal leading-[30px] text-justify text-grey-700">
                {currentReview.content}
              </p>

              {/* Divider */}
              <div className="w-full h-px bg-[#B7BFCF] rotate-180"></div>

              {/* Bottom Section - Navigation & User Info */}
              <div className="flex flex-row-reverse justify-between items-center w-full">
                {/* Navigation Buttons */}
                <div className="flex flex-row-reverse w-full items-start gap-4 mx-auto">
                  {/* Previous Button */}
                  <CustomButton
                    onClick={handlePrevious}
                    size="md"
                    variant="outline"
                    icon={<Icon icon="ooui:next-rtl" />}
                    disabled={isAnimating}
                  />

                  {/* Next Button */}
                  <CustomButton
                    onClick={handleNext}
                    size="md"
                    variant="outline"
                    icon={<Icon icon="ooui:next-ltr" />}
                    disabled={isAnimating}
                  />
                </div>

                {/* User Info & Logo */}
                <div className="flex flex-row-reverse items-center gap-4 mx-auto relative">
                  {/* User Name & Position */}
                  <div className="flex flex-col items-start gap-0.5 w-[271px]">
                    <p className="w-full text-base font-medium leading-[30px] text-right text-grey-700">
                      {currentReview.organizationName}
                    </p>
                    <p className="w-full text-sm font-normal leading-6 text-right text-grey-600">
                      {currentReview.reviewerName} -{" "}
                      {currentReview.reviewerPosition}
                    </p>
                  </div>

                  {/* Logo */}
                  <div className="relative w-[65px] h-16 flex-shrink-0">
                    <Image
                      src={currentReview.logo}
                      alt={currentReview.organizationName}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(0);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-out-left {
          from {
            opacity: 1;
            transform: translateX(0);
          }
          to {
            opacity: 0;
            transform: translateX(-50px);
          }
        }

        @keyframes slide-out-right {
          from {
            opacity: 1;
            transform: translateX(0);
          }
          to {
            opacity: 0;
            transform: translateX(50px);
          }
        }

        .animate-slide-in {
          animation: slide-in 0.3s ease-in-out;
        }

        .animate-slide-out-left {
          animation: slide-out-left 0.3s ease-in-out;
        }

        .animate-slide-out-right {
          animation: slide-out-right 0.3s ease-in-out;
        }
      `}</style>
    </section>
  );
};

export default CustomerReviewsSection;
