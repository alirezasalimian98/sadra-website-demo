// components/Footer/FooterWithRules.tsx
"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";

export default function FooterWithRules() {
  const pathname = usePathname(); // client-only [web:418]
  const hideBanner = pathname === "/about"; // example

  return <Footer hideBanner={hideBanner} />;
}
