import type { Metadata } from "next";
import { Manrope, Source_Sans_3 } from "next/font/google";
import { Suspense } from "react";
import { BackToTop } from "@/components/BackToTop";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  ...pageMetadata({
    title: site.name,
    description: site.description,
    path: "/",
  }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${sourceSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-ink">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Suspense fallback={<div className="h-[73px] bg-navy" />}>
          <Header />
        </Suspense>
        <Suspense fallback={null}>
          <Breadcrumbs />
        </Suspense>
        <main id="main-content" className="page-fade flex-1">
          {children}
        </main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
