"use client";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import ScrollToTop from "@/components/ScrollToTop";
import "./globals.css";

export default function RootLayout({ children }) {
  useSmoothScroll();

  return (
    <html lang="en">
      <body className="min-w-[100vw] overflow-x-hidden">
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
