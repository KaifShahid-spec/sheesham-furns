"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES } from "@/lib/constants";
import { useCart } from "@/context/CartContext";

export default function TopBar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const { totalItems } = useCart();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const url = selectedCategory
        ? `/shop/${selectedCategory}?search=${encodeURIComponent(searchQuery)}`
        : `/shop?search=${encodeURIComponent(searchQuery)}`;
      window.location.href = url;
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-2 md:px-4 py-2 md:py-3">
        {/* Flex container for Logo, Search, and Icons */}
        <div className="flex items-center justify-between gap-2 md:gap-4">
          
          {/* Logo - Left */}
          <Link href="/" className="flex items-center shrink-0">
            <img 
              src="/BGLOGO.png" 
              alt="Sheesham Furns" 
              className="h-8 md:h-16 w-auto object-contain transition-transform hover:scale-105" 
            />
          </Link>

          {/* Search Bar - Center (Visible on both Mobile & Desktop) */}
          <form
            onSubmit={handleSearch}
            className="flex-1 flex items-center max-w-2xl mx-auto"
          >
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 min-w-0 px-2 py-1.5 md:px-4 md:py-2 border border-gray-300 rounded-l focus:outline-none focus:border-amber-700 text-xs md:text-sm"
            />
            
            {/* Category Select - Sirf Desktop pe dikhega */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="hidden md:block px-3 py-2 border-y border-gray-300 bg-gray-50 text-sm text-gray-700 focus:outline-none"
            >
              <option value="">ALL CATEGORIES</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.slug} value={cat.slug}>{cat.name}</option>
              ))}
            </select>

            <button
              type="submit"
              className="px-3 md:px-6 py-1.5 md:py-2 bg-amber-700 text-white rounded-r hover:bg-amber-800 transition-colors shrink-0"
            >
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </form>

          {/* Right Side Icons */}
          <div className="flex items-center gap-1 md:gap-4 text-sm text-gray-700 shrink-0">
            <Link href="/admin/login" className="hidden lg:block hover:text-amber-700 font-medium">
              LOGIN
            </Link>
            
            <Link href="/cart" className="relative flex items-center gap-1 hover:text-amber-700 p-1 md:p-2">
              <svg className="w-5 h-5 md:w-7 md:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-amber-700 text-white text-[10px] font-bold rounded-full w-4 h-4 md:w-5 md:h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}