import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-primary",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-secondary",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aura Automotive | Supercar Excellence",
  description: "Experience the peak of automotive design and performance.",
};

import SmoothScroller from "./components/SmoothScroller";
import CustomCursor from "./components/CustomCursor";
import Preloader from "./components/Preloader";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#030303] text-white selection:bg-red-500/30 selection:text-red-200">
        <CustomCursor />
        <Preloader />
        <SmoothScroller>
          {children}
        </SmoothScroller>
      </body>
    </html>
  );
}
