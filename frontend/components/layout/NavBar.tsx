"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import BrowseCategoriesMenu from "./BrowseCategoriesMenu";

const NAV_LINKS = [
  { href: "/", label: "HOME" },
  { href: "/shop", label: "SHOP" },
  { href: "/about", label: "ABOUT" },
  { href: "/contact", label: "CONTACT" },
  { href: "/our-store", label: "STORE" },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    // 👈 'sticky', 'top', 'z-40' sab hata diya hai taaki gap na aaye
    <div className="bg-amber-800 text-white shadow-md relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center">
          
          {/* Browse Categories */}
          <div className="bg-white text-gray-700 border-r border-gray-200 shrink-0 h-full">
            <BrowseCategoriesMenu />
          </div>

          {/* Nav Links (Scrollable on Mobile) */}
          <nav className="flex items-center overflow-x-auto whitespace-nowrap scrollbar-hide flex-1">
            {NAV_LINKS.map((link) => {
              const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-3 text-xs md:text-sm font-medium transition-colors ${
                    isActive ? "text-white bg-amber-900" : "text-white/90 hover:bg-amber-900/50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}