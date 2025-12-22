import type { Metadata } from "next";
import "../globals.css";
import { Providers, ThemeProvider } from "@/providers";
import { ToastProvider } from "@/providers/toast/ToastProvider";
import { ToastContainer } from "@/components/custom-ui/ToastContainer";
import { Footer, Navbar } from "@/components";
import FooterWithRules from "@/components/layout/FooterWithRules";

export const metadata: Metadata = {
  title: "صدرا | نرم‌افزار حسابداری و مدیریت کسب‌وکار",
  description:
    "صدرا - راهکار جامع حسابداری و مدیریت کسب‌وکار برای شرکت‌های کوچک، متوسط و بزرگ. سامانه مودیان، آهن‌افزار و راهکارهای هوشمند صنعتی.",
  keywords: [
    "صدرا",
    "نرم‌افزار حسابداری",
    "مدیریت کسب‌وکار",
    "سامانه مودیان",
    "آهن‌افزار",
  ],
  authors: [{ name: "صدرا" }],
  openGraph: {
    title: "صدرا | نرم‌افزار حسابداری و مدیریت کسب‌وکار",
    description:
      "راهکار جامع حسابداری و مدیریت کسب‌وکار برای شرکت‌های کوچک، متوسط و بزرگ",
    locale: "fa_IR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        {/* Preload Noora fonts for better performance */}
        <link
          rel="preload"
          href="/fonts/Variable/Farsinumeral/Noora-FD-VF[DSTY,wght].woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/Variable/Noora-VF[DSTY,wght].woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className="font-sans bg-background-50 w-full h-full antialiased"
        dir="rtl"
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ToastProvider>
            <Providers>
              <div className="fixed w-full top-0 inset-x-0 flex justify-center z-50 pointer-events-none px-2 sm:px-4 md:px-6 lg:px-8 pt-2 sm:pt-3 md:pt-4">
                <div className="pointer-events-auto w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px]">
                  <Navbar />
                </div>
              </div>
              {children}
              {/* <Footer /> */}
              <FooterWithRules />

              <ToastContainer />
            </Providers>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
