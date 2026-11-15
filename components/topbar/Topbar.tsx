

import Image from "next/image";
import { ChevronDown, Menu, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import MainButton from "../shared/Button";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";

import { Button } from "../ui/button";
import Link from "next/link";
import ShoppingCard from "./components/ShoppingCard";
import UserAccount from "./components/UserAccount";
import { menuItems } from "@/constants/navigation";

const Topbar = () => {

  return (
    <header className="w-full border-b border-gray-100 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:flex-nowrap lg:px-8">
        {/* Logo & Mobile Menu */}
        <div className="flex shrink-0 items-center gap-3">
          <Sheet>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu size={24} />
                </Button>
              }
            />

            <SheetContent side="left" className="w-72 overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="text-left text-xl font-semibold">
                  Menu
                </SheetTitle>
              </SheetHeader>

              <nav className="mt-8">
                <ul className="flex flex-col gap-2">
                  {menuItems.map((item) => (
                    <li key={item.href}>
                      {item.submenu ? (
                        <details className="group rounded-lg">
                          <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-black">
                            {item.title}
                            <ChevronDown
                              size={16}
                              aria-hidden="true"
                              className="transition-transform duration-200 group-open:rotate-180"
                            />
                          </summary>
                          <ul className="ms-4 mt-1 flex flex-col gap-1 border-s-2 border-green-100 ps-3">
                            {item.submenu.map((subItem) => (
                              <li key={subItem.href}>
                                <Link
                                  href={subItem.href}
                                  className="block rounded-lg px-3 py-2.5 text-sm text-gray-600 transition hover:bg-green-50 hover:text-green-800"
                                >
                                  {subItem.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </details>
                      ) : (
                        <Link
                          href={item.href}
                          className="block rounded-lg px-4 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-black"
                        >
                          {item.title}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </SheetContent>
          </Sheet>

          <Image
            src="/logo.png"
            alt="Plantiva logo"
            width={100}
            height={100}
            priority
            className="h-auto w-20 sm:w-24"
          />
        </div>

        {/* Search */}
        <div className="order-3 w-full lg:order-0 lg:max-w-sm lg:flex-1">
          <div className="relative flex items-center">
            <Input
              type="search"
              placeholder="Search plants..."
              className="h-11 rounded-full border-gray-200 bg-gray-50 pr-24 pl-4 text-sm focus-visible:ring-green-600"
            />

            <MainButton className="absolute right-1 top-1/2 flex h-9 -translate-y-1/2 items-center gap-2 rounded-full px-4 hover:cursor-pointer">
              <Search size={16} />
              <span>Search</span>
            </MainButton>
          </div>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <ShoppingCard/>
         <UserAccount/>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
