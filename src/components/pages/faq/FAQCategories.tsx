"use client";

import React from "react";
import FAQBaseComponent from "./FAQBaseComponent";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_DATA_1: FAQItem[] = [
  {
    id: "1",
    question: "چگونه می‌توانم محصولات صدرا افزار را خریداری کنم؟",
    answer:
      "برای خریداری محصولات صدرا افزار می‌توانید از طریق وب‌سایت ما اقدام کنید یا با تیم فروش ما تماس بگیرید. ما خدمات مشاوره رایگان و دمو محصول را نیز ارائه می‌دهیم.",
  },
  {
    id: "2",
    question: "آیا محصولات شما قابلیت سفارشی‌سازی دارند؟",
    answer:
      "بله، تمامی محصولات ما قابلیت سفارشی‌سازی دارند و می‌توانند با نیازهای خاص کسب‌وکار شما هماهنگ شوند. تیم فنی ما آماده است تا بهترین راه‌حل را برای شما فراهم کند.",
  },
  {
    id: "3",
    question: "چه مدت زمان برای پیاده‌سازی محصول نیاز است؟",
    answer:
      "مدت زمان پیاده‌سازی بستگی به نوع محصول و پیچیدگی پروژه دارد. معمولاً این فرآیند بین 2 تا 8 هفته طول می‌کشد. تیم ما در تمام مراحل با شما همراه خواهد بود.",
  },
  {
    id: "4",
    question: "آیا خدمات پشتیبانی فنی ارائه می‌دهید؟",
    answer:
      "بله، ما خدمات پشتیبانی فنی 24/7 را ارائه می‌دهیم. تیم پشتیبانی ما همیشه آماده است تا به سوالات و مشکلات شما پاسخ دهد.",
  },
  {
    id: "5",
    question: "آیا امکان استفاده آزمایشی از محصولات وجود دارد؟",
    answer:
      "بله، ما دوره آزمایشی 30 روزه رایگان برای تمامی محصولات خود ارائه می‌دهیم. در این مدت می‌توانید تمامی ویژگی‌های محصول را بدون هیچ محدودیتی تست کنید.",
  },
  {
    id: "6",
    question: "آیا محصولات با سیستم‌های دیگر قابل یکپارچه‌سازی هستند؟",
    answer:
      "بله، محصولات ما با استانداردهای روز دنیا طراحی شده‌اند و قابلیت یکپارچه‌سازی با اکثر سیستم‌های موجود در بازار را دارند. تیم فنی ما در این زمینه به شما مشاوره خواهد داد.",
  },
];
const FAQ_DATA_2: FAQItem[] = [
  {
    id: "1",
    question: "چگونه می‌توانم با تیم پشتیبانی تماس بگیرم؟",
    answer:
      "شما می‌توانید از طریق شماره تلفن، ایمیل یا فرم تماس در وب‌سایت با ما در ارتباط باشید. تیم پشتیبانی ما 24 ساعته آماده پاسخگویی به شماست.",
  },
  {
    id: "2",
    question: "زمان پاسخگویی به درخواست‌ها چقدر است؟",
    answer:
      "ما تلاش می‌کنیم که در کمتر از 2 ساعت به درخواست‌های شما پاسخ دهیم. در مواقع اضطراری، پشتیبانی تلفنی فوری در دسترس است.",
  },
  {
    id: "3",
    question: "آیا مشاوره تخصصی ارائه می‌دهید؟",
    answer:
      "بله، تیم مشاوران متخصص ما آماده است تا در زمینه انتخاب بهترین راه‌حل برای کسب‌وکار شما مشاوره دهند. این خدمات به صورت رایگان ارائه می‌شود.",
  },
  {
    id: "4",
    question: "آدرس دفتر مرکزی شما کجاست؟",
    answer:
      "دفتر مرکزی ما در تهران، میدان ونک واقع شده است. شما می‌توانید برای ملاقات حضوری با ما هماهنگ کنید.",
  },
  {
    id: "5",
    question: "آیا امکان درخواست ویزیت حضوری وجود دارد؟",
    answer:
      "بله، شما می‌توانید با هماهنگی قبلی از دفتر ما بازدید کنید و با تیم فنی و فروش ما به صورت حضوری ملاقات داشته باشید.",
  },
  {
    id: "6",
    question: "چگونه می‌توانم شکایت یا پیشنهاد خود را ثبت کنم؟",
    answer:
      "شما می‌توانید از طریق فرم نظرسنجی در وب‌سایت یا ایمیل مستقیم، نظرات، شکایات و پیشنهادات خود را با ما در میان بگذارید. ما به تمامی بازخوردها اهمیت می‌دهیم.",
  },
];
const FAQ_DATA_3: FAQItem[] = [
  {
    id: "1",
    question: "قوانین استفاده از خدمات شما چیست؟",
    answer:
      "قوانین استفاده از خدمات ما در صفحه قوانین و مقررات به طور کامل شرح داده شده است. کاربران موظف به رعایت این قوانین هستند.",
  },
  {
    id: "2",
    question: "آیا اطلاعات من محفوظ است؟",
    answer:
      "بله، ما از بالاترین استانداردهای امنیتی برای حفاظت از اطلاعات شما استفاده می‌کنیم. تمامی داده‌ها رمزنگاری شده و در سرورهای امن نگهداری می‌شوند.",
  },
  {
    id: "3",
    question: "شرایط لغو قرارداد چیست؟",
    answer:
      "شرایط لغو قرارداد بستگی به نوع خدمات دارد. معمولاً با اطلاع 30 روزه می‌توانید قرارداد خود را لغو کنید. جزئیات بیشتر در قرارداد ذکر شده است.",
  },
  {
    id: "4",
    question: "آیا امکان استرداد وجه وجود دارد؟",
    answer:
      "بله، در صورت عدم رضایت در 15 روز اول، امکان استرداد کامل وجه وجود دارد. پس از این مدت، استرداد وجه تناسبی انجام می‌شود.",
  },
  {
    id: "5",
    question: "حق مالکیت معنوی محصولات متعلق به چه کسی است؟",
    answer:
      "تمامی حقوق مالکیت معنوی محصولات متعلق به شرکت صدرا افزار است. کاربران فقط مجوز استفاده از نرم‌افزار را دریافت می‌کنند.",
  },
  {
    id: "6",
    question: "آیا می‌توانم محصولات را به دیگران منتقل کنم؟",
    answer:
      "انتقال مجوز استفاده از محصولات نیازمند تایید کتبی از شرکت است. برای این کار باید با بخش فروش تماس بگیرید.",
  },
];

export const FAQ_CATEGORIES = {
  products: { data: FAQ_DATA_1, title: "محصولات", key: "products" },
  contact: { data: FAQ_DATA_2, title: "تماس با ما", key: "contact" },
  terms: { data: FAQ_DATA_3, title: "قوانین و شرایط", key: "terms" },
} as const;

interface FAQCategoriesProps {
  searchQuery?: string;
  selectedCategory?: string;
}

const FAQCategories = ({
  searchQuery = "",
  selectedCategory,
}: FAQCategoriesProps) => {
  // Filter function to search in FAQ data
  const filterFAQs = (faqs: FAQItem[]) => {
    if (!searchQuery) return faqs;

    const query = searchQuery.toLowerCase();
    return faqs.filter(
      (faq) =>
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query)
    );
  };

  // Determine which categories to show
  const categoriesToShow = selectedCategory
    ? [FAQ_CATEGORIES[selectedCategory as keyof typeof FAQ_CATEGORIES]]
    : Object.values(FAQ_CATEGORIES);

  // Filter and collect all FAQs
  const filteredCategories = categoriesToShow
    .map((category) => ({
      ...category,
      data: filterFAQs(category.data),
    }))
    .filter((category) => category.data.length > 0); // Only show categories with results

  // Show message if no results found
  if (filteredCategories.length === 0) {
    return (
      <section className="flex items-center justify-center py-20">
        <p className="text-lg text-grey-500">
          نتیجه‌ای برای جستجوی شما یافت نشد.
        </p>
      </section>
    );
  }

  return (
    <section>
      {filteredCategories.map((category) => (
        <FAQBaseComponent
          key={category.key}
          faqData={category.data}
          title={category.title}
          description="سوالات متداول در این دسته"
        />
      ))}
    </section>
  );
};

export default FAQCategories;
