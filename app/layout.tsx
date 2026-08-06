import type { Metadata } from "next";
import Script from "next/script";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import FloatingCallButton from "@/components/layout/FloatingCallButton";
import Footer from "@/components/layout/Footer";
import CookieConsentBanner from "@/components/cookie-consent/CookieConsentBanner";
import CookiePreferencesModal from "@/components/cookie-consent/CookiePreferencesModal";
import { CookieConsentProvider } from "@/components/cookie-consent/CookieConsentProvider";
import ConsentGatedTracking from "@/components/cookie-consent/ConsentGatedTracking";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Parts Central | Quality OEM Used Auto Parts",
  description:
    "Affordable, trusted used OEM engines, transmissions, and auto parts with fitment help, warranty terms, and shipping support.",
  keywords: [
    "used auto parts",
    "used oem parts",
    "used engine",
    "used transmission",
    "car parts",
    "parts central",
  ],
  openGraph: {
    title: "Parts Central | Quality OEM Used Auto Parts",
    description:
      "Find reliable used OEM auto parts with clear quote details, fitment help, and shipping support.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${sora.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var storedTheme = window.localStorage.getItem("parts-central-theme");
                  var theme = storedTheme === "dark" || storedTheme === "light"
                    ? storedTheme
                    : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
                  document.documentElement.classList.toggle("dark", theme === "dark");
                  document.documentElement.classList.toggle("light", theme === "light");
                  document.documentElement.style.colorScheme = theme;
                } catch (error) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <CookieConsentProvider>
          <ConsentGatedTracking />
          <Navbar />
          <FloatingCallButton />
          <main className="flex-1">{children}</main>
          <Footer />
          <CookieConsentBanner />
          <CookiePreferencesModal />
        </CookieConsentProvider>
      </body>
    </html>
  );
}

