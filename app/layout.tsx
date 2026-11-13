import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import Topbar from "@/components/topbar/Topbar";
import { ConvexClientProvider } from "./ConvexClientProvider";
import { Toaster } from "@/components/ui/toast";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const inter = localFont({
  src: [
    { path: "./fonts/inter/Inter_28pt-Medium.ttf" },
    { path: "./fonts/inter/Inter_28pt-Regular.ttf" },
    { path: "./fonts/inter/Inter_28pt-SemiBold.ttf" },
    { path: "./fonts/inter/Inter_28pt-SemiBoldItalic.ttf" },
  ],
  variable: "--font-inter",
});

const lora = localFont({
  src: [
    { path: "./fonts/lora/Lora-Bold.ttf" },
    { path: "./fonts/lora/Lora-Medium.ttf" },
    { path: "./fonts/lora/Lora-SemiBold.ttf" },
    { path: "./fonts/lora/Lora-Regular.ttf" },
  ],
  variable: "--font-lora",
});

const montserrat = localFont({
  src: [
    { path: "./fonts/montserrat/Montserrat-Regular.ttf" },
    { path: "./fonts/montserrat/Montserrat-Medium.ttf" },
    { path: "./fonts/montserrat/Montserrat-SemiBold.ttf" },
    { path: "./fonts/montserrat/Montserrat-Bold.ttf" },
  ],
  variable: "--font-montserrat",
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
          <Topbar />
          {children}
          <Toaster/>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
