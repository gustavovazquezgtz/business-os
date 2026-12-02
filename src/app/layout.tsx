import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { OnboardingTour } from "@/components/tour/OnboardingTour";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Business Intelligence & Optimization OS",
  description: "An AI business operating system that observes, understands, simulates, optimizes, and recommends.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-text-primary">
        <div className="flex min-h-screen">
          <Suspense>
            <Sidebar />
          </Suspense>
          <div className="flex-1 min-w-0 flex flex-col">
            <Suspense>
              <Topbar />
            </Suspense>
            <main className="flex-1 min-w-0">{children}</main>
          </div>
        </div>
        <Suspense>
          <OnboardingTour />
        </Suspense>
      </body>
    </html>
  );
}
