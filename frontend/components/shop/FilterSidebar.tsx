"use client";

import { CATEGORIES } from "@/lib/constants";

interface FilterSidebarProps {
  selectedCategory: string;
  onCategoryChange: (slug: string) => void;
  minPrice: number | null;
  maxPrice: number | null;
  onPriceChange: (min: number | null, max: number | null) => void;
}

const PRICE_RANGES = [
  { label: "Under Rs 50,000", min: 0, max: 50000 },
  { label: "Rs 50,000 – 100,000", min: 50000, max: 100000 },
  { label: "Rs 100,000 – 200,000", min: 100000, max: 200000 },
  { label: "Rs 200,000 – 300,000", min: 200000, max: 300000 },
  { label: "Above Rs 300,000", min: 300000, max: null },
];

export default function FilterSidebar({
  selectedCategory,
  onCategoryChange,
  minPrice,
  maxPrice,
  onPriceChange,
}: FilterSidebarProps) {
  return (
    <aside className="w-full lg:w-64 flex-shrink-0">
      <div className="bg-white rounded-lg p-5 shadow-sm sticky top-4">
        <h3 className="font-bold text-lg text-gray-800 mb-4">Filters</h3>

        {/* Categories */}
        <div className="mb-6">
          <h4 className="font-semibold text-sm text-gray-700 mb-3">
            Categories
          </h4>
          <div className="space-y-2">
            <button
              onClick={() => onCategoryChange("")}
              className={`block w-full text-left text-sm px-3 py-2 rounded transition-colors ${
                selectedCategory === ""
                  ? "bg-amber-700 text-white"
                  : "text-gray-600 hover:bg-stone-100"
              }`}
            >
              All Categories
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => onCategoryChange(cat.slug)}
                className={`block w-full text-left text-sm px-3 py-2 rounded transition-colors ${
                  selectedCategory === cat.slug
                    ? "bg-amber-700 text-white"
                    : "text-gray-600 hover:bg-stone-100"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Price */}
        <div>
          <h4 className="font-semibold text-sm text-gray-700 mb-3">
            Price Range
          </h4>
          <div className="space-y-2">
            <button
              onClick={() => onPriceChange(null, null)}
              className={`block w-full text-left text-sm px-3 py-2 rounded transition-colors ${
                minPrice === null && maxPrice === null
                  ? "bg-amber-700 text-white"
                  : "text-gray-600 hover:bg-stone-100"
              }`}
            >
              All Prices
            </button>
            {PRICE_RANGES.map((range, idx) => {
              const isActive = minPrice === range.min && maxPrice === range.max;
              return (
                <button
                  key={idx}
                  onClick={() => onPriceChange(range.min, range.max)}
                  className={`block w-full text-left text-sm px-3 py-2 rounded transition-colors ${
                    isActive
                      ? "bg-amber-700 text-white"
                      : "text-gray-600 hover:bg-stone-100"
                  }`}
                >
                  {range.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
}