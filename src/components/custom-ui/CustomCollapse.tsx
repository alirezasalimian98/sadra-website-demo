"use client";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { useState } from "react";

const ProductMenu = [
  { title: "صدرا", href: "/products/sadra" },
  { title: "آهن افزار", href: "/products/ahanafzar" },
  { title: "سامانه مودیان", href: "/products/movadian" },
];
const SourcesMenu = [
  { title: "بلاگ", href: "/blog" },
  { title: "ویدئوهای جامع", href: "/videos" },
];
const SolutionMenu = [
  { title: "کسب و کارهای کوچک و متوسط(SMEs)", href: "/solutions/sme" },
  { title: "آهن بازارگانان حقیقی و حقوقی", href: "/solutions/traders" },
  { title: "بنگاه داران", href: "/solutions/businesses" },
  { title: "شرکت‌های تولیدی و کارگاهی", href: "/solutions/manufacturing" },
  { title: "صنایع فولادی", href: "/solutions/steel" },
  { title: "هوشمندسازی صنایع", href: "/solutions/smart-industry" },
];
const AboutUsMenu = [
  { title: "درباره ما", href: "/about" },
  { title: "تماس با ما", href: "/contact" },
  { title: "مشتریان", href: "/customers" },
  { title: "فرصت‌های شغلی", href: "/careers" },
];
type CustomCollapseProps = {
  onNavigate?: () => void;
};

const CustomCollapse = ({ onNavigate }: CustomCollapseProps) => {
  const [openItem, setOpenItem] = useState<string | null>(null);

  const handleToggle = (item: string) => {
    setOpenItem(openItem === item ? null : item);
  };
  return (
    <div className="p-3">
      <Collapsible
        defaultOpen={false}
        className="p-3 data-[state=open]:border-2 data-[state=open]:border-grey-200 data-[state=open]:rounded-xl"
        open={openItem === "products"}
        onOpenChange={() => handleToggle("products")}
      >
        <CollapsibleTrigger asChild>
          <button className="group flex justify-between w-full hover:bg-grey-50 active:bg-grey-50 active:border-grey-200 active:border rounded-xl px-2 py-0.5">
            <p className="text-[14px] leading-6">محصولات</p>
            <Icon
              icon="iconamoon:arrow-down-2"
              className="relative top-1px ml-1 size-5 transition duration-300 group-data-[state=open]:rotate-180"
              aria-hidden="true"
            />
          </button>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <nav className="flex flex-col justify-center items-start gap-3">
            {ProductMenu.map((item) => (
              <Link
                onClick={onNavigate} // Close drawer on click
                key={item.href}
                href={item.href}
                className="flex gap-1 hover:bg-grey-50 active:bg-grey-50 rounded-xl px-3 py-1 w-full active:border active:border-primary-main"
              >
                <div className="border-fill-animation pr-2">
                  <p className="text-[14px] leading-6 mr-2">{item.title}</p>
                </div>
              </Link>
            ))}
          </nav>
        </CollapsibleContent>
      </Collapsible>
      <Collapsible
        defaultOpen={false}
        className="p-3 data-[state=open]:border-2 data-[state=open]:border-grey-200 data-[state=open]:rounded-xl"
      >
        <CollapsibleTrigger asChild>
          <Link
            onClick={onNavigate} // Close drawer on click
            href={"/#activity-areas"}
            className="group flex justify-between w-full hover:bg-grey-50 active:bg-grey-50 active:border-grey-200 active:border rounded-xl px-2 py-0.5"
          >
            <p className="text-[14px] leading-6">حوزههای فعالیت</p>
          </Link>
        </CollapsibleTrigger>
      </Collapsible>
      <Collapsible
        defaultOpen={false}
        className="p-3 data-[state=open]:border-2 data-[state=open]:border-grey-200 data-[state=open]:rounded-xl"
        open={openItem === "solutions"}
        onOpenChange={() => handleToggle("solutions")}
      >
        <CollapsibleTrigger asChild>
          <button className="group flex justify-between w-full hover:bg-grey-50 active:bg-grey-50 active:border-grey-200 active:border rounded-xl px-2 py-0.5">
            <p className="text-[14px] leading-6">راهکارها</p>
            <Icon
              icon="iconamoon:arrow-down-2"
              className="relative top-1px ml-1 size-5 transition duration-300 group-data-[state=open]:rotate-180"
              aria-hidden="true"
            />
          </button>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <nav className="flex flex-col justify-center items-start gap-3">
            {SolutionMenu.map((item) => (
              <Link
                onClick={onNavigate} // Close drawer on click
                key={item.href}
                href={item.href}
                className="flex gap-1 hover:bg-grey-50 active:bg-grey-50 rounded-xl px-3 py-1 w-full active:border active:border-primary-main"
              >
                <div className="border-fill-animation pr-2">
                  <p className="text-[14px] leading-6 mr-2">{item.title}</p>
                </div>
              </Link>
            ))}
          </nav>
        </CollapsibleContent>
      </Collapsible>
      <Collapsible
        defaultOpen={false}
        className="p-3 data-[state=open]:border-2 data-[state=open]:border-grey-200 data-[state=open]:rounded-xl"
        open={openItem === "about"}
        onOpenChange={() => handleToggle("about")}
      >
        <CollapsibleTrigger asChild>
          <button className="group flex justify-between w-full hover:bg-grey-50 active:bg-grey-50 active:border-grey-200 active:border rounded-xl px-2 py-0.5">
            <p className="text-[14px] leading-6">دربازه ما</p>
            <Icon
              icon="iconamoon:arrow-down-2"
              className="relative top-1px ml-1 size-5 transition duration-300 group-data-[state=open]:rotate-180"
              aria-hidden="true"
            />
          </button>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <nav className="flex flex-col justify-center items-start gap-3">
            {AboutUsMenu.map((item) => (
              <Link
                onClick={onNavigate} // Close drawer on click
                key={item.href}
                href={item.href}
                className="flex gap-1 hover:bg-grey-50 active:bg-grey-50 rounded-xl px-3 py-1 w-full active:border active:border-primary-main"
              >
                <div className="border-fill-animation pr-2">
                  <p className="text-[14px] leading-6 mr-2">{item.title}</p>
                </div>
              </Link>
            ))}
          </nav>
        </CollapsibleContent>
      </Collapsible>
      <Collapsible
        defaultOpen={false}
        className="p-3 data-[state=open]:border-2 data-[state=open]:border-grey-200 data-[state=open]:rounded-xl"
        open={openItem === "sources"}
        onOpenChange={() => handleToggle("sources")}
      >
        <CollapsibleTrigger asChild>
          <button className="group flex justify-between w-full hover:bg-grey-50 active:bg-grey-50 active:border-grey-200 active:border rounded-xl px-2 py-0.5">
            <p className="text-[14px] leading-6">منابع</p>
            <Icon
              icon="iconamoon:arrow-down-2"
              className="relative top-1px ml-1 size-5 transition duration-300 group-data-[state=open]:rotate-180"
              aria-hidden="true"
            />
          </button>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <nav className="flex flex-col justify-center items-start gap-3">
            {SourcesMenu.map((item) => (
              <Link
                onClick={onNavigate} // Close drawer on click
                key={item.href}
                href={item.href}
                className="flex gap-1 hover:bg-grey-50 active:bg-grey-50 rounded-xl px-3 py-1 w-full active:border active:border-primary-main"
              >
                <div className="border-fill-animation pr-2">
                  <p className="text-[14px] leading-6 mr-2">{item.title}</p>
                </div>
              </Link>
            ))}
          </nav>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};

export default CustomCollapse;
