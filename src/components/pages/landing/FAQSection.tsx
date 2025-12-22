// "use client";

// import { useScrollAnimation } from "@/hooks/useScrollAnimation";
// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from "@/components/ui/accordion";
// import { Icon } from "@iconify/react";
// import { cn } from "@/lib/utils";

// interface FAQItem {
//   id: string;
//   question: string;
//   answer: string;
// }

// const FAQ_DATA: FAQItem[] = [
//   {
//     id: "1",
//     question:
//       "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
//     answer:
//       "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.",
//   },
//   {
//     id: "2",
//     question:
//       "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
//     answer:
//       "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.",
//   },
//   {
//     id: "3",
//     question:
//       "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
//     answer:
//       "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.",
//   },
//   {
//     id: "4",
//     question:
//       "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
//     answer:
//       "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.",
//   },
//   {
//     id: "5",
//     question:
//       "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
//     answer:
//       "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.",
//   },
//   {
//     id: "6",
//     question:
//       "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
//     answer:
//       "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.",
//   },
// ];

// export default function FAQSection() {
//   const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

//   return (
//     <section
//       ref={ref}
//       className={cn(
//         "relative w-full py-16 md:py-20 lg:py-24 scroll-animate",
//         isVisible && "animate-zoom-in"
//       )}
//     >
//       <div className="w-full max-w-[1416px] mx-auto px-4 md:px-6 lg:px-8">
//         {/* Container - matches Figma: flex-col, items-start, gap-60px */}
//         <div className="flex flex-col items-start gap-[60px] w-full">
//           {/* Title Section - matches Figma: flex-col, items-end, gap-20px */}
//           <div className="flex flex-col items-end gap-5 w-full">
//             {/* Title Row - matches Figma: flex-row, justify-between, gap-20px */}
//             <div className="flex  justify-center items-center gap-5 w-full">
//               {/* Title - matches Figma: H4, 20px, font-weight 600, line-height 32px, text-right */}
//               <h4 className="text-[20px] font-semibold leading-8 text-right text-primary-main">
//                 پرسش‌های متداول
//               </h4>
//             </div>

//             {/* Description - matches Figma: Body 1, 16px, font-weight 400, line-height 30px, color #212936, text-center */}
//             <p className="body-1 text-[16px] font-normal leading-[30px] text-grey-800 text-center w-full">
//               لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
//               استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
//               ستون و سطرآنچنان که لازم است
//             </p>
//           </div>

//           {/* Questions Section - matches Figma: flex-col, gap-12px, width 1416px */}
//           <div className="flex flex-col items-start gap-3 w-full">
//             <Accordion type="single" collapsible className="w-full">
//               {FAQ_DATA.map((faq) => (
//                 <AccordionItem
//                   key={faq.id}
//                   value={faq.id}
//                   className={cn(
//                     "border border-grey-200 rounded-xl mb-3 last:mb-0",
//                     "transition-all duration-300 ease-in-out",
//                     "data-[state=open]:border-primary-200 data-[state=open]:shadow-sm"
//                   )}
//                 >
//                   {/* FAQ Row - matches Figma: padding 20px 24px, gap-24px */}
//                   <AccordionTrigger
//                     className={cn(
//                       "px-6 py-5 gap-6 hover:no-underline group",
//                       "flex flex-row-reverse justify-end items-start w-full",
//                       "transition-all duration-300 ease-in-out",
//                       "[&>svg]:hidden" // Hide default chevron
//                     )}
//                   >
//                     {/* Question Container - matches Figma: flex-row, justify-end, gap-16px */}
//                     <div className="flex flex-row-reverse justify-end items-start gap-4 flex-1 w-full">
//                       {/* Icon - matches Figma: 24x24, rotated 180deg for RTL */}
//                       <Icon
//                         icon="hugeicons:arrow-down-02"
//                         width={24}
//                         height={24}
//                         className="text-[#4D5461] shrink-0 transition-transform duration-300 ease-in-out rotate-180 group-data-[state=open]:rotate-0"
//                       />

//                       {/* Question Text - matches Figma: Body 2, 16px, font-weight 500, line-height 30px, color #4D5461, text-right */}
//                       <p className="body-2 text-[16px] font-medium leading-[30px] text-grey-600 text-right flex-1">
//                         {faq.question}
//                       </p>
//                     </div>
//                   </AccordionTrigger>

//                   {/* Answer Section - matches Figma: gap-6px */}
//                   <AccordionContent className="px-6 pb-5 pt-0">
//                     <div className="flex flex-col items-start gap-1.5 accordion-content-inner">
//                       {/* Divider - matches Figma: 1px solid #D2D5DB */}
//                       <div className="w-full h-px bg-[#D2D5DB] mb-1.5 accordion-divider" />

//                       {/* Answer Text - matches Figma: Body 2 or Body 3 */}
//                       <p className="body-2 text-[16px] font-normal leading-6 text-grey-600 text-right accordion-text">
//                         {faq.answer}
//                       </p>
//                     </div>
//                   </AccordionContent>
//                 </AccordionItem>
//               ))}
//             </Accordion>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    id: "1",
    question:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    answer:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.",
  },
  {
    id: "2",
    question:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    answer:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.",
  },
  {
    id: "3",
    question:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    answer:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.",
  },
  {
    id: "4",
    question:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    answer:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.",
  },
  {
    id: "5",
    question:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    answer:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.",
  },
  {
    id: "6",
    question:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    answer:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.",
  },
];

export default function ProductFAQ() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section
      ref={ref}
      className={cn(
        "relative w-full py-16 md:py-20 lg:py-24 scroll-animate",
        isVisible && "animate-zoom-in"
      )}
    >
      <div className="w-full max-w-[1416px] mx-auto px-4 md:px-46 lg:px-42">
        {/* Container - matches Figma: flex-col, items-start, gap-60px */}
        <div className="flex flex-col items-start gap-[60px] w-full">
          {/* Title Section - matches Figma: flex-col, items-end, gap-20px */}
          <div className="flex flex-col items-end gap-5 w-full">
            {/* Title Row - matches Figma: flex-row, justify-between, gap-20px */}
            <div className="flex  justify-center items-center gap-5 w-full">
              {/* Title - matches Figma: H4, 20px, font-weight 600, line-height 32px, text-right */}
              <h4 className="text-[20px] font-semibold leading-8 text-right text-primary-main">
                پرسش‌های متداول
              </h4>
            </div>

            {/* Description - matches Figma: Body 1, 16px, font-weight 400, line-height 30px, color #212936, text-center */}
            <p className="body-1 text-[16px] font-normal leading-[30px] text-grey-800 text-center w-full">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
              ستون و سطرآنچنان که لازم است
            </p>
          </div>

          {/* Questions Section - matches Figma: flex-col, gap-12px, width 1416px */}
          <div className="flex flex-col items-start gap-3 w-full">
            <Accordion type="single" collapsible className="w-full">
              {FAQ_DATA.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className={cn(
                    "border border-grey-200 rounded-xl mb-3 last:mb-0",
                    "transition-all duration-300 ease-in-out",
                    "data-[state=open]:border-primary-200 data-[state=open]:shadow-sm"
                  )}
                >
                  {/* FAQ Row - matches Figma: padding 20px 24px, gap-24px */}
                  <AccordionTrigger
                    className={cn(
                      "px-6 py-5 gap-6 hover:no-underline group",
                      "flex flex-row-reverse justify-end items-start w-full",
                      "transition-all duration-300 ease-in-out",
                      "[&>svg]:hidden" // Hide default chevron
                    )}
                  >
                    {/* Question Container - matches Figma: flex-row, justify-end, gap-16px */}
                    <div className="flex flex-row-reverse justify-end items-start gap-4 flex-1 w-full">
                      {/* Icon - matches Figma: 24x24, rotated 180deg for RTL */}
                      <Icon
                        icon="hugeicons:arrow-down-02"
                        width={24}
                        height={24}
                        className="text-[#4D5461] shrink-0 transition-transform duration-300 ease-in-out rotate-180 group-data-[state=open]:rotate-180"
                      />

                      {/* Question Text - matches Figma: Body 2, 16px, font-weight 500, line-height 30px, color #4D5461, text-right */}
                      <p className="body-2 text-[16px] font-medium leading-[30px] text-grey-600 text-right flex-1">
                        {faq.question}
                      </p>
                    </div>
                  </AccordionTrigger>

                  {/* Answer Section - matches Figma: gap-6px */}
                  <AccordionContent className="px-6 pb-5 pt-0 accordion-content">
                    <div className="flex flex-col items-start gap-1.5 accordion-content-inner">
                      {/* Divider - matches Figma: 1px solid #D2D5DB */}
                      <div className="w-full h-px bg-[#D2D5DB] mb-1.5 accordion-divider" />

                      {/* Answer Text - matches Figma: Body 2 or Body 3 */}
                      <p className="body-2 text-[16px] font-normal leading-6 text-grey-600 text-right accordion-text">
                        {faq.answer}
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
