"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES } from "@/lib/constants";

export default function BrowseCategoriesMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* Button — Mobile par sirf ☰ icon, Desktop par text + arrow */}
      <button
        className="flex items-center gap-2 px-3 md:px-4 py-3 text-sm font-medium text-gray-700 hover:text-amber-700 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Browse Categories"
      >
        {/* Hamburger Icon — sab par visible */}
        <svg
          className="w-5 h-5 md:w-4 md:h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>

        {/* Text — sirf desktop (md+) par dikhega */}
        <span className="hidden md:inline">BROWSE CATEGORIES</span>

        {/* Arrow — sirf desktop (md+) par dikhega */}
        <svg
          className={`hidden md:block w-3 h-3 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute left-0 top-full z-50 w-64 md:w-72 bg-white shadow-lg border border-gray-200 py-2 rounded-b-md">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/shop/${cat.slug}`}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-amber-800 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {cat.name}
            </Link>
          ))}
          <div className="border-t border-gray-100 my-1"></div>
          <Link
            href="/custom-design"
            className="block px-4 py-2 text-sm font-medium text-amber-800 hover:bg-amber-50"
            onClick={() => setIsOpen(false)}
          >
            Customize Furniture Enquiry
          </Link>
        </div>
      )}
    </div>
  );
}