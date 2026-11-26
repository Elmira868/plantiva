import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import Topbar from "@/components/topbar/Topbar";
import { ConvexClientProvider } from "./ConvexClientProvider";
import { Toaster } from "@/components/ui/toast";
import Menu from '@/components/menu/Menu'
import { Suspense } from "react";
import Footer from "@/components/shared/Footer";
import { CartProvider } from "@/lib/cart-context";
const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const inter = localFont({
  src: [
    {
      path: "./fonts/Inter/Inter_28pt-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/Inter/Inter_28pt-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Inter/Inter_28pt-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/Inter/Inter_28pt-SemiBoldItalic.ttf",
      weight: "600",
      style: "italic",
    },
  ],
  variable: "--font-inter-src",
});

const lora = localFont({
  src: [
    {
      path: "./fonts/Lora/Lora-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/Lora/Lora-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/Lora/Lora-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/Lora/Lora-Regular.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-lora-src",
});

const montserrat = localFont({
  src: [
    {
      path: "./fonts/Montserrat/Montserrat-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Montserrat/Montserrat-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/Montserrat/Montserrat-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/Montserrat/Montserrat-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-montserrat-src",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Plantiva",
    default: "Plantiva",
  },
  description:
    "Plantiva is a modern e-commerce platform for plant enthusiasts, offering a wide range of plants, gardening tools, and accessories. Discover the joy of gardening with our curated selection of high-quality products.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full antialiased", "font-sans", geist.variable)}
    >
      <body
        className={`min-h-full flex flex-col ${inter.variable} ${lora.variable} ${montserrat.variable}`}
      >
        <ConvexClientProvider>
          <CartProvider>
            <Topbar />
            <Suspense fallback={<nav aria-label="Main navigation" className="h-12 border-b border-gray-100 bg-white" />}>
              <Menu />
            </Suspense>
            {children}
            <Toaster/>
            <Footer/>
          </CartProvider>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
