"use client";

import Link from "next/link";
import type { CartItem as CartItemType } from "@/lib/types";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export default function CartItem({
  item,
  onUpdateQuantity,
  onRemove,
}: CartItemProps) {
  const categorySlug = item.categorySlug || "shop";
  const productUrl = `/shop/${categorySlug}/${item.productSlug}`;

  return (
    <div className="flex gap-3 md:gap-4 py-4 md:py-5 border-b border-gray-100 last:border-0">
      {/* Image */}
      <Link
        href={productUrl}
        className="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 bg-stone-100 rounded-sm overflow-hidden relative"
      >
        {item.imageUrl ? (
          <div
            className="absolute inset-0 bg-cover bg-center hover:scale-105 transition-transform duration-500"
            style={{ backgroundImage: `url(${item.imageUrl})` }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-3xl">
            🪑
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0 flex flex-col">
        <Link
          href={productUrl}
          className="font-serif font-bold text-gray-900 hover:text-amber-700 transition-colors text-sm md:text-base line-clamp-2 leading-tight"
        >
          {item.productName}
        </Link>

        <p className="text-[10px] md:text-xs text-amber-700 uppercase tracking-wider font-semibold mt-1">
          💬 Price on Request
        </p>

        {/* Quantity & Remove */}
        <div className="flex items-center justify-between mt-auto gap-2">
          <div className="flex items-center border border-gray-300 rounded-sm">
            <button
              onClick={() => onUpdateQuantity(item.productId, item.quantity - 1)}
              className="px-2 md:px-3 py-1 text-gray-600 hover:bg-stone-100 transition-colors text-sm"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="px-2 md:px-3 py-1 min-w-[2rem] md:min-w-[2.5rem] text-center text-xs md:text-sm font-semibold">
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)}
              className="px-2 md:px-3 py-1 text-gray-600 hover:bg-stone-100 transition-colors text-sm"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <button
            onClick={() => onRemove(item.productId)}
            className="text-[10px] md:text-xs text-red-500 hover:text-red-700 uppercase tracking-wider font-semibold transition-colors"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}