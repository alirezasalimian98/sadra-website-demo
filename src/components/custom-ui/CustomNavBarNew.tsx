"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { useTheme } from "next-themes";
import CustomButton from "./CustomButton";
import { CustomDrawer } from "./CustomDrawer";
import { useState } from "react";

// Menu data structure (same as original)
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
        { title: "راهکار فروشگاهی", href: "/#solutions" },
        { title: "راهکار انبارداری", href: "/#solutions" },
        { title: "راهکار رستورانی", href: "/#solutions" },
      ],
      [
        { title: "راهکار تولیدی", href: "/#solutions" },
        { title: "راهکار حمل و نقل", href: "/#solutions" },
        { title: "راهکار خدماتی", href: "/#solutions" },
      ],
    ],
  },
} as const;

export function CustomNavBarNew() {
  const { resolvedTheme, setTheme } = useTheme();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [closingMenu, setClosingMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isDark = resolvedTheme === "dark";

  const handleMouseEnter = (menuName: string) => {
    // If switching between menus, do it instantly without closing animation
    if (openMenu && openMenu !== menuName) {
      setClosingMenu(null);
      setOpenMenu(menuName);
    } else {
      setClosingMenu(null);
      setOpenMenu(menuName);
    }
  };

  const handleMouseLeave = () => {
    if (openMenu) {
      setClosingMenu(openMenu);
      setOpenMenu(null);
      // Clear closing state after animation
      setTimeout(() => setClosingMenu(null), 500);
    }
  };

  return (
    <nav
      className="flex justify-between border border-primary-main rounded-3xl px-3 sm:px-4 md:px-6 py-2 
    sm:py-2.5 md:py-3 bg-white-main text-grey-700 h-[56px] sm:h-[60px] md:h-[68px] relative xl:justify-start 
    items-center w-full transition-all duration-300 ease-in-out z-[999999]"
    >
      {/* Logo */}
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

      {/* Mobile Controls */}
      <div className="flex items-center gap-1.5 sm:gap-2 xl:hidden shrink-0">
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
              color="var(--primary-main)"
            />
          ) : (
            <Icon
              icon="clarity:sun-line"
              width="19"
              height="19"
              color="var(--primary-main)"
            />
          )}
        </button>
        <CustomDrawer />
      </div>

      {/* Desktop Menu */}
      <div className="hidden xl:flex w-full justify-start items-center">
        <div onMouseLeave={handleMouseLeave}>
          <ul className="flex items-center gap-1">
            {/* Products Menu */}
            <li className="relative">
              <div
                onMouseEnter={() => handleMouseEnter("products")}
                className="relative"
              >
                <button className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-white-main px-4 py-2 text-sm font-medium transition-colors hover:bg-grey-50 hover:text-grey-900 focus:bg-grey-50 focus:text-grey-900 focus:outline-none">
                  {MENU_DATA.products.title}
                  <Icon
                    icon="hugeicons:arrow-down-01"
                    className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                      openMenu === "products" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Full Width Dropdown - Slides from top */}
                {(openMenu === "products" || closingMenu === "products") && (
                  <div className="fixed left-0 right-0 top-[76px] w-full pointer-events-none z-[999997]">
                    <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-2 sm:px-4 md:px-6 lg:px-8 pointer-events-auto">
                      <div
                        className={`${
                          closingMenu === "products"
                            ? "animate-slide-up-navbar"
                            : "animate-slide-down-navbar"
                        } bg-white-main flex items-center gap-5 justify-between rounded-2xl border border-grey-200 p-3 shadow-lg`}
                        style={{ height: "230px" }}
                      >
                        <div className="flex flex-col gap-3 justify-start w-[30%]">
                          {MENU_DATA.products.items.map((item, index) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className={`block w-full hover:bg-grey-50 rounded-xl px-3 py-1 ${
                                index === MENU_DATA.products.items.length - 1
                                  ? ""
                                  : "border-b border-grey-100"
                              }`}
                            >
                              <div className="border-fill-animation pr-2">
                                <p className="text-sm leading-6 font-medium text-right">
                                  {item.title}
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>
                        {MENU_DATA.products.image && (
                          <Image
                            src={MENU_DATA.products.image.src}
                            width={MENU_DATA.products.image.width}
                            height={MENU_DATA.products.image.height}
                            className="rounded-xl"
                            alt={MENU_DATA.products.image.alt}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </li>

            {/* Activity Areas - Simple Link */}
            <li>
              <Link
                href="/#activity-areas"
                className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-white-main px-4 py-2 text-sm font-medium transition-colors hover:bg-grey-50 hover:text-grey-900 focus:bg-grey-50 focus:text-grey-900 focus:outline-none"
              >
                حوزه‌های فعالیت
              </Link>
            </li>

            {/* Solutions Menu */}
            <li className="relative">
              <div
                onMouseEnter={() => handleMouseEnter("solutions")}
                className="relative"
              >
                <button className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-white-main px-4 py-2 text-sm font-medium transition-colors hover:bg-grey-50 hover:text-grey-900 focus:bg-grey-50 focus:text-grey-900 focus:outline-none">
                  {MENU_DATA.solutions.title}
                  <Icon
                    icon="hugeicons:arrow-down-01"
                    className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                      openMenu === "solutions" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Full Width Dropdown - Slides from top */}
                {(openMenu === "solutions" || closingMenu === "solutions") && (
                  <div className="fixed left-0 right-0 top-[76px] w-full pointer-events-none z-[999997]">
                    <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-2 sm:px-4 md:px-6 lg:px-8 pointer-events-auto">
                      <div
                        className={`${
                          closingMenu === "solutions"
                            ? "animate-slide-up-navbar"
                            : "animate-slide-down-navbar"
                        } flex items-center gap-5 justify-between h-[230px] p-3 rounded-2xl border border-grey-200 bg-white-main shadow-lg`}
                      >
                        {MENU_DATA.solutions.columns.map((column, colIndex) => (
                          <div
                            key={colIndex}
                            className="flex flex-col gap-3 justify-start w-full"
                          >
                            {column.map((item, index) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                className={`block w-full hover:bg-grey-50 rounded-xl px-3 py-1 ${
                                  index === column.length - 1
                                    ? ""
                                    : "border-b border-grey-100"
                                }`}
                              >
                                <div className="border-fill-animation pr-2">
                                  <p className="text-sm leading-6 font-medium text-right">
                                    {item.title}
                                  </p>
                                </div>
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </li>

            {/* About Menu */}
            <li className="relative">
              <div
                onMouseEnter={() => handleMouseEnter("about")}
                className="relative"
              >
                <button className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-white-main px-4 py-2 text-sm font-medium transition-colors hover:bg-grey-50 hover:text-grey-900 focus:bg-grey-50 focus:text-grey-900 focus:outline-none">
                  {MENU_DATA.about.title}
                  <Icon
                    icon="hugeicons:arrow-down-01"
                    className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                      openMenu === "about" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Full Width Dropdown - Slides from top */}
                {(openMenu === "about" || closingMenu === "about") && (
                  <div className="fixed left-0 right-0 top-[76px] w-full pointer-events-none z-[999997]">
                    <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-2 sm:px-4 md:px-6 lg:px-8 pointer-events-auto">
                      <div
                        className={`${
                          closingMenu === "about"
                            ? "animate-slide-up-navbar"
                            : "animate-slide-down-navbar"
                        } bg-white-main flex items-center gap-5 justify-between rounded-2xl border border-grey-200 p-3 shadow-lg`}
                        style={{ height: "230px" }}
                      >
                        <div className="flex flex-col gap-3 justify-start w-[30%]">
                          {MENU_DATA.about.items.map((item, index) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className={`block w-full hover:bg-grey-50 rounded-xl px-3 py-1 ${
                                index === MENU_DATA.about.items.length - 1
                                  ? ""
                                  : "border-b border-grey-100"
                              }`}
                            >
                              <div className="border-fill-animation pr-2">
                                <p className="text-sm leading-6 font-medium text-right">
                                  {item.title}
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>
                        {MENU_DATA.about.image && (
                          <Image
                            src={MENU_DATA.about.image.src}
                            width={MENU_DATA.about.image.width}
                            height={MENU_DATA.about.image.height}
                            className="rounded-xl"
                            alt={MENU_DATA.about.image.alt}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </li>

            {/* Sources Menu */}
            <li className="relative">
              <div
                onMouseEnter={() => handleMouseEnter("sources")}
                className="relative"
              >
                <button className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-white-main px-4 py-2 text-sm font-medium transition-colors hover:bg-grey-50 hover:text-grey-900 focus:bg-grey-50 focus:text-grey-900 focus:outline-none">
                  {MENU_DATA.sources.title}
                  <Icon
                    icon="hugeicons:arrow-down-01"
                    className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                      openMenu === "sources" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Full Width Dropdown - Slides from top */}
                {(openMenu === "sources" || closingMenu === "sources") && (
                  <div className="fixed left-0 right-0 top-[76px] w-full pointer-events-none z-[999997]">
                    <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-2 sm:px-4 md:px-6 lg:px-8 pointer-events-auto">
                      <div
                        className={`${
                          closingMenu === "sources"
                            ? "animate-slide-up-navbar"
                            : "animate-slide-down-navbar"
                        } bg-white-main flex items-center gap-5 justify-between rounded-2xl border border-grey-200 p-3 shadow-lg`}
                        style={{ height: "140px" }}
                      >
                        <div className="flex flex-col gap-3 justify-start w-full">
                          {MENU_DATA.sources.items.map((item, index) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className={`block w-full hover:bg-grey-50 rounded-xl px-3 py-1 ${
                                index === MENU_DATA.sources.items.length - 1
                                  ? ""
                                  : "border-b border-grey-100"
                              }`}
                            >
                              <div className="border-fill-animation pr-2">
                                <p className="text-sm leading-6 font-medium text-right">
                                  {item.title}
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Right Side Buttons */}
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
              color="var(--primary-main)"
            />
          ) : (
            <Icon
              icon="clarity:sun-line"
              width="19"
              height="19"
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
    </nav>
  );
}
