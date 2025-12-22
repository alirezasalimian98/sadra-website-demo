/**
 * API Configuration
 * Base URL and endpoint definitions for Sadra Afzar backend
 */

export const API_CONFIG = {
  BASE_URL:
    process.env.NEXT_PUBLIC_SADRA_API_URL || "http://192.168.50.65:9079",
  ENDPOINTS: {
    GET_BY_MODULE: "/api/SadraAfzarSite/GetByModuleName",
    CREATE_UPDATE: "/api/SadraAfzarSite",
  },
} as const;

/**
 * Module names for different sections of the website
 * Add more as needed for different pages/sections
 */
export const MODULE_NAMES = {
  HERO_SECTION: "تسک فلو",
  ACTIVITY_AREAS: "ActivityAreas",
  OUR_PRODUCTS: "OurProducts",
  CUSTOMERS: "Customers",
  FAQ: "FAQ",
  SERVICES: "Services",
  SOLUTIONS: "Solutions",
  INFOGRAPHY: "Infography",
  ABOUT_US: "AboutUs",
  CONTACT: "Contact",
  BLOG: "Blog",
  CAREERS: "Careers",
  PRODUCTS: "Products",
  VIDEOS: "Videos",
  TERMS_OF_SERVICE: "TermsOfService",
} as const;

export type ModuleName = (typeof MODULE_NAMES)[keyof typeof MODULE_NAMES];
