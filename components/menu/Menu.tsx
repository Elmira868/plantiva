"use client";

import { menuItems } from "@/constants/navigation";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const MenuPage = () => {

  const pathname = usePathname();

  // State to track which submenu is open, if any
  const [openMenu, setOpenMenu] = useState<{
    href: string;
    pathname: string;
  } | null>(null);

  const navRef = useRef<HTMLElement>(null);

  // Function to open a submenu
  const openSubmenu = (href: string) => setOpenMenu({ href, pathname });

// Effect to handle clicks outside the menu and pressing the Escape key
  useEffect(() => {

    // Handle clicks outside the menu to close any open submenu
    const handleClickOutside = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };

    // Handle pressing the Escape key to close any open submenu
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };

    // Add event listeners for clicks outside the menu and pressing the Escape key
    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    // Cleanup function to remove event listeners when the component unmounts
    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Function to determine if a menu item is active based on the current pathname
  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className="w-full border-b border-gray-100 bg-white"
    >
      <ul className="mx-auto hidden max-w-7xl items-center gap-2 px-4 py-2 lg:flex sm:px-6 lg:px-8">
        {menuItems.map((item) => {
          const isOpen =
            openMenu?.href === item.href && openMenu.pathname === pathname;
          const active = isActive(item.href);

          return (
            <li
              key={item.href}
              className="relative w-full md:w-auto"
              onMouseEnter={() => item.submenu && openSubmenu(item.href)}
              onMouseLeave={() => item.submenu && setOpenMenu(null)}
            >
              {item.submenu ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMenu(isOpen ? null : { href: item.href, pathname })
                    }
                    aria-expanded={isOpen}
                    aria-controls={`submenu-${item.href.replace(/\W/g, "-")}`}
                    aria-haspopup="true"
                    aria-current={active ? "page" : undefined}
                    className={`flex w-full items-center justify-between gap-1.5 rounded-full px-4 py-2 text-sm font-inter font-medium transition-colors md:w-auto ${
                      isOpen || active
                        ? "bg-background text-primary"
                        : "text-gray-700 hover:text-secondary"
                    }`}
                  >
                    {item.title}
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <ul
                    id={`submenu-${item.href.replace(/\W/g, "-")}`}
                    className={`absolute inset-s-0 top-full z-50 min-w-52 rounded-2xl border border-accent/20 bg-white p-2 shadow-xl shadow-primary/5 font-inter transition-[opacity,transform,visibility] duration-200
                      ${
                        isOpen
                          ? "visible translate-y-0 opacity-100"
                          : "invisible -translate-y-1 opacity-0"
                      }`}
                  >
                    {item.submenu.map((subItem) => (
                      <li key={subItem.href}>
                        <Link
                          href={subItem.href}
                          aria-current={
                            pathname === subItem.href ? "page" : undefined
                          }
                          className={`block rounded-xl px-4 py-2.5 text-sm transition-colors ${
                            pathname === subItem.href
                              ? "bg-background font-medium text-primary"
                              : "text-gray-600 hover:bg-background hover:text-primary"
                          }`}
                        >
                          {subItem.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-accent/75 text-primary"
                      : "text-gray-700 hover:bg-background hover:text-primary"
                  }`}
                >
                  {item.title}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default MenuPage;
