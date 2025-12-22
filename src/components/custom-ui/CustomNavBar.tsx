"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { useTheme } from "next-themes";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import CustomButton from "./CustomButton";
import { CustomDrawer } from "./CustomDrawer";

// Menu data structure
const MENU_DATA = {
  sources: {
    title: "منابع",
    items: [
      { title: "بلاگ", href: "/blog" },
      { title: "ویدئوهای جامع", href: "/videos" },
    ],
  },
  products: {
    title: "محصولات",
    items: [
      { title: "صدرا", href: "/products/sadra" },
      { title: "آهن افزار", href: "/products/ahanafzar" },
      { title: "سامانه مودیان", href: "/products/movadian" },
    ],
    image: {
      src: "/images/hero/logo-navbar.svg",
      width: 235,
      height: 226,
      alt: "محصولات صدرا",
    },
  },
  about: {
    title: "درباره ما",
    items: [
      { title: "درباره ما", href: "/about" },
      { title: "تماس با ما", href: "/contact" },
      { title: "مشتریان", href: "/customers" },
      { title: "فرصت‌های شغلی", href: "/careers" },
    ],
    image: {
      src: "/images/hero/logo-navbar-2.svg",
      width: 200,
      height: 200,
      alt: "درباره صدرا",
    },
  },
  solutions: {
    title: "راهکارها",
    columns: [
      [
        { title: "کسب و کارهای کوچک و متوسط(SMEs)", href: "/solutions/sme" },
        { title: "بازارگانان حقیقی و حقوقی", href: "/solutions/traders" },
        { title: "بنگاه داران", href: "/solutions/businesses" },
      ],
      [
        {
          title: "شرکت‌های تولیدی و کارگاهی",
          href: "/solutions/manufacturing",
        },
        { title: "صنایع فولادی", href: "/solutions/steel" },
        { title: "هوشمندسازی صنایع", href: "/solutions/smart-industry" },
      ],
    ],
  },
} as const;

export function CustomNavBar() {
  const { setTheme, resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <NavigationMenu
      className="flex justify-between border border-primary-main rounded-3xl px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-white-main text-grey-700 
    h-[56px] sm:h-[60px] md:h-[68px] relative xl:justify-start items-center w-full transition-all duration-300 ease-in-out z-9999990"
    >
      <Link href="/" aria-label="صفحه اصلی صدرا" className="shrink-0">
        {isDark ? (
          <Image
            alt="لوگو صدرا"
            src="/images/hero/logo-dark.svg"
            width={65}
            height={44}
            className="w-[50px] h-[34px] sm:w-[55px] sm:h-[38px] md:w-[65px] md:h-[44px]"
            priority
          />
        ) : (
          <Image
            alt="لوگو صدرا"
            src="/images/hero/Logo-1.svg"
            width={65}
            height={44}
            className="w-[50px] h-[34px] sm:w-[55px] sm:h-[38px] md:w-[65px] md:h-[44px]"
            priority
          />
        )}
      </Link>

      <div className="flex items-center gap-1.5 sm:gap-2 xl:hidden shrink-0">
        {/* Theme Toggle - Mobile/Tablet */}
        <button
          onClick={() => setTheme(isDark ? "light" : "dark")}
          className="flex items-center justify-center p-2 rounded-lg cursor-pointer transition-colors relative"
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {!isDark ? (
            <Icon
              icon="f7:moon"
              width="19"
              height="19"
              className="transition-opacity"
              color="var(--primary-main)"
            />
          ) : (
            <Icon
              icon="clarity:sun-line"
              width="19"
              height="19"
              className="transition-opacity"
              color="var(--primary-main)"
            />
          )}
        </button>
        <CustomDrawer />
      </div>

      <nav className="hidden xl:flex w-full justify-start items-start">
        <NavigationMenuList className="flex">
          {/* Products Menu */}
          <MenuWithDropdown
            title={MENU_DATA.products.title}
            items={MENU_DATA.products.items}
            image={MENU_DATA.products.image}
          />
          {/* Activity Areas - Simple Link */}
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link
                href="/#activity-areas"
                className="group inline-flex h-10 w-max items-center justify-center rounded-md
       bg-white-main px-4 py-2 text-sm font-medium transition-colors hover:bg-grey-50
        hover:text-grey-900 focus:bg-grey-50 focus:text-grey-900 focus:outline-none
         disabled:pointer-events-none disabled:opacity-50"
              >
                حوزه‌های فعالیت
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>

          {/* Solutions Menu */}
          <NavigationMenuItem>
            <NavigationMenuTrigger>
              {MENU_DATA.solutions.title}
            </NavigationMenuTrigger>
            <NavigationMenuContent className="md:w-full">
              <div className="w-full flex items-center gap-5 justify-between h-[230px] p-3 rounded-2xl border border-grey-200 bg-white-main">
                {MENU_DATA.solutions.columns.map((column, colIndex) => (
                  <div
                    key={colIndex}
                    className="flex flex-col gap-3 justify-start w-full"
                  >
                    {column.map((item, index) => (
                      <ListItem
                        key={item.href}
                        href={item.href}
                        title={item.title}
                        className={
                          index === column.length - 1 ? "border-none" : ""
                        }
                      />
                    ))}
                  </div>
                ))}
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>

          {/* About Menu */}
          <MenuWithDropdown
            title={MENU_DATA.about.title}
            items={MENU_DATA.about.items}
            image={MENU_DATA.about.image}
          />

          {/* Sources Menu */}
          <MenuWithDropdown
            title={MENU_DATA.sources.title}
            items={MENU_DATA.sources.items}
            // height="140px"
          />
        </NavigationMenuList>
      </nav>

      <div className="hidden xl:flex w-full justify-end items-center gap-3 2xl:gap-4 mr-2 2xl:mr-4">
        <button
          onClick={() => setTheme(isDark ? "light" : "dark")}
          className="flex items-center justify-center p-2 cursor-pointer rounded-lg transition-colors relative"
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {!isDark ? (
            <Icon
              icon="f7:moon"
              width="19"
              height="19"
              className="transition-opacity"
              color="var(--primary-main)"
            />
          ) : (
            <Icon
              icon="clarity:sun-line"
              width="19"
              height="19"
              className="transition-opacity"
              color="var(--primary-main)"
            />
          )}
        </button>

        <CustomButton variant="outline" size="md">
          ورود به صدرا من
        </CustomButton>
        <CustomButton
          variant="secondaryFilled"
          size="md"
          icon={<Icon icon="hugeicons:arrow-left-02" width="24" height="24" />}
          className="btn-shine"
        >
          درخواست دمو
        </CustomButton>
      </div>
    </NavigationMenu>
  );
}

// Reusable dropdown menu component
function MenuWithDropdown({
  title,
  items,
  image,
  height = "230px",
}: {
  title: string;
  items: readonly { title: string; href: string }[];
  image?: { src: string; width: number; height: number; alt: string };
  height?: string;
}) {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger>{title}</NavigationMenuTrigger>
      <NavigationMenuContent className="md:w-full">
        <div
          className="w-full bg-white-main flex items-center gap-5 justify-between rounded-2xl border border-grey-200 p-3"
          style={{ height }}
        >
          <div className="flex flex-col gap-3 justify-start w-[30%]">
            {items.map((item, index) => (
              <ListItem
                key={item.href}
                href={item.href}
                title={item.title}
                className={index === items.length - 1 ? "border-none" : ""}
              />
            ))}
          </div>
          {image && (
            <Image
              src={image.src}
              width={image.width}
              height={image.height}
              className="rounded-xl"
              alt={image.alt}
            />
          )}
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}

// ListItem component with border animation
export function ListItem({
  title,
  children,
  href,
  className = "",
  ...props
}: React.ComponentPropsWithoutRef<"div"> & { href: string; title: string }) {
  return (
    <div {...props} className={`border-b border-grey-100 ${className}`}>
      <NavigationMenuLink asChild>
        <Link
          href={href}
          className="block w-full hover:bg-grey-50 rounded-xl px-3 py-1"
        >
          <div className="border-fill-animation pr-2">
            <p className="text-sm leading-6 font-medium text-right">{title}</p>
          </div>
          {children && (
            <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
              {children}
            </p>
          )}
        </Link>
      </NavigationMenuLink>
    </div>
  );
}
