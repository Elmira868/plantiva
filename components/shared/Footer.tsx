
import { Suspense } from "react";
import { Mail, MapPin, Phone, Leaf } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import CurrentYear from "./CurrentYear";

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 sm:gap-8 lg:gap-12">

          {/* Logo & Description */}
          <div className="flex flex-col gap-4 py-6 sm:py-0">
            <Link href="/" className="relative w-32 h-14">
              <Image
                src="/logo.png"
                alt="Plantiva logo"
                fill
                sizes="128px"
                className="object-contain object-left"
              />
            </Link>

            <p className="text-sm text-gray-500 leading-7 max-w-xs">
              Bring nature into your home with beautiful plants.
              Discover the perfect greenery to make your space
              more peaceful and alive.
            </p>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Leaf size={17} className="shrink-0" />
              <span>Make your space greener.</span>
            </div>
          </div>

          <Separator className="sm:hidden" />

          {/* Contact Information */}
          <div className="flex flex-col gap-5 py-6 sm:py-0">
            <h2 className="font-semibold text-gray-900">
              Contact Information
            </h2>

            <div className="flex flex-col gap-4">
              <Link
                href="mailto:test@gmail.com"
                className="flex items-center gap-3 text-sm text-gray-600 hover:text-black transition-colors"
              >
                <Mail size={18} className="shrink-0" />
                <span>test@gmail.com</span>
              </Link>

              <div className="flex items-start gap-3 text-sm text-gray-600">
                <MapPin size={18} className="shrink-0 mt-0.5" />
                <span className="leading-6">
                  1093 Marigold Lane, Coral Way, Miami, Florida, 33169
                </span>
              </div>

              <Link
                href="tel:0123456789"
                className="flex items-center gap-3 text-sm text-gray-600 hover:text-black transition-colors"
              >
                <Phone size={18} className="shrink-0" />
                <span>0123-456-789</span>
              </Link>
            </div>
          </div>

          <Separator className="sm:hidden" />

          {/* Information */}
          <div className="flex flex-col gap-5 py-6 sm:py-0">
            <h2 className="font-semibold text-gray-900">
              Information
            </h2>

            <nav className="flex flex-col items-start gap-4">
              <Link href="/contact-us" className="text-sm text-gray-600 hover:text-black transition-colors">
                Contact Us
              </Link>
              <Link href="/about-us" className="text-sm text-gray-600 hover:text-black transition-colors">
                About Us
              </Link>
              <Link href="/faq" className="text-sm text-gray-600 hover:text-black transition-colors">
                FAQs
              </Link>
              <Link href="/privacy-policy" className="text-sm text-gray-600 hover:text-black transition-colors">
                Privacy Policy
              </Link>
            </nav>
          </div>

          <Separator className="sm:hidden" />

          {/* Stay Connected */}
          <div className="flex flex-col gap-4 py-6 sm:py-0">
            <h2 className="font-semibold text-gray-900">
              Stay Connected
            </h2>

            <p className="text-sm text-gray-500 leading-6">
              Stay inspired with fresh ideas and discover
              more ways to bring nature into your home.
            </p>

            <Link
              href="/plants"
              className="inline-flex w-fit items-center gap-2 text-sm font-medium text-gray-800 border-b border-gray-800 pb-1 hover:text-gray-500 hover:border-gray-500 transition-colors"
            >
              Explore Our Plants
              <Leaf size={16} />
            </Link>
          </div>

        </div>

        {/* Bottom Footer */}
        <Separator className="my-2 sm:mt-10 sm:mb-0" />

        <div className="pt-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-center sm:text-left">
          <p className="text-xs text-gray-500">
            ©{" "}
            <Suspense fallback={<span>...</span>}>
              <CurrentYear />
            </Suspense>{" "}
            Plantiva. All rights reserved.
          </p>

          <p className="text-xs text-gray-500">
            Made with love for plant lovers.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
