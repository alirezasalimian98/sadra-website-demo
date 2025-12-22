// components/Footer/FooterWithRules.tsx
"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";

/**
 * Footer configuration for specific pages
 * Best Practice: Centralized configuration for footer variations
 */
interface FooterConfig {
  hideBanner?: boolean;
  buttonText?: string;
}

/**
 * Route-specific footer configurations
 * Add new routes here to customize footer behavior per page
 */
const FOOTER_CONFIGS: Record<string, FooterConfig> = {
  "/about": {
    hideBanner: true, // Hide banner on about page
  },
  "/careers": {
    hideBanner: false, // Show banner
    buttonText: "تماس با ما", // Custom button text for careers
  },
};

/**
 * Default footer configuration (used when no specific config exists)
 */
const DEFAULT_CONFIG: FooterConfig = {
  hideBanner: false,
  buttonText: "مشاهده دمو رایگان", // Default button text
};

/**
 * FooterWithRules Component
 * Applies route-based rules to customize footer appearance
 *
 * Usage: Simply import and use in layout.tsx
 * The component automatically detects the current route and applies appropriate rules
 */
export default function FooterWithRules() {
  const pathname = usePathname();

  // Get configuration for current route or use default
  const config = FOOTER_CONFIGS[pathname] || DEFAULT_CONFIG;

  return (
    <Footer
      hideBanner={config.hideBanner ?? DEFAULT_CONFIG.hideBanner}
      buttontext={config.buttonText ?? DEFAULT_CONFIG.buttonText}
    />
  );
}
