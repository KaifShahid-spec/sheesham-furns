"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import CartItem from "@/components/cart/CartItem";
import CartSummary from "@/components/cart/CartSummary";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalItems } = useCart();

  return (
    <div className="bg-[#f5f0e8] min-h-screen">
      {/* ============ HERO HEADER ============ */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-16">
          <nav className="text-[10px] md:text-xs text-gray-500 uppercase tracking-[0.2em] mb-3 md:mb-4">
            <Link href="/" className="hover:text-amber-700">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-800">Cart</span>
          </nav>
          <p className="text-[10px] md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-2 md:mb-4">
            Your Selection
          </p>
          <h1 className="text-3xl md:text-6xl lg:text-7xl font-serif text-gray-900 mb-3 md:mb-4 leading-tight">
            Shopping{" "}
            <em className="italic text-amber-700">Cart</em>
          </h1>
          <p className="text-sm md:text-lg text-gray-600 max-w-3xl leading-relaxed">
            {totalItems > 0
              ? `You have ${totalItems} item${totalItems > 1 ? "s" : ""} in your cart.`
              : "Your cart is currently empty."}
          </p>
        </div>
      </div>

      {/* ============ CONTENT ============ */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-24">
        {items.length === 0 ? (
          /* ============ EMPTY STATE ============ */
          <div className="text-center py-16 md:py-20 bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6 md:p-16">
            <div className="text-5xl md:text-7xl mb-4 md:mb-6">🛒</div>
            <p className="text-[10px] md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3 md:mb-4">
              Nothing Here Yet
            </p>
            <h2 className="text-2xl md:text-4xl font-serif text-gray-900 mb-3 md:mb-4">
              Your Cart is{" "}
              <em className="italic text-amber-700">Empty</em>
            </h2>
            <p className="text-sm md:text-base text-gray-600 mb-6 md:mb-8 max-w-md mx-auto leading-relaxed">
              Add some handcrafted Sheesham furniture to get started.
            </p>
            <Link
              href="/shop"
              className="inline-block px-6 py-3 md:px-10 md:py-4 bg-amber-700 hover:bg-amber-800 text-white font-semibold rounded-sm transition-colors uppercase tracking-[0.2em] text-xs md:text-sm"
            >
              Browse Collections
            </Link>
          </div>
        ) : (
          /* ============ CART WITH ITEMS ============ */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-4 md:p-8">
                <div className="mb-4 md:mb-6 pb-3 md:pb-4 border-b border-gray-100">
                  <p className="text-[10px] md:text-xs text-amber-700 uppercase tracking-[0.3em] font-bold mb-1 md:mb-2">
                    Your Items
                  </p>
                  <h2 className="text-xl md:text-3xl font-serif text-gray-900">
                    Cart{" "}
                    <em className="italic text-amber-700">
                      ({totalItems})
                    </em>
                  </h2>
                </div>

                <div className="space-y-2">
                  {items.map((item) => (
                    <CartItem
                      key={item.productId}
                      item={item}
                      onUpdateQuantity={updateQuantity}
                      onRemove={removeItem}
                    />
                  ))}
                </div>

                {/* Continue Shopping Link */}
                <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-gray-100">
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 text-xs md:text-sm text-amber-700 hover:text-amber-800 font-semibold transition-colors"
                  >
                    ← Continue Shopping
                  </Link>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-4 md:p-8 lg:sticky lg:top-4">
                <div className="mb-4 md:mb-6 pb-3 md:pb-4 border-b border-gray-100">
                  <p className="text-[10px] md:text-xs text-amber-700 uppercase tracking-[0.3em] font-bold mb-1 md:mb-2">
                    Summary
                  </p>
                  <h2 className="text-xl md:text-2xl font-serif text-gray-900">
                    Order{" "}
                    <em className="italic text-amber-700">Summary</em>
                  </h2>
                </div>

                <CartSummary />

                {/* Trust Badges */}
                <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-gray-100 grid grid-cols-2 lg:grid-cols-1 gap-2 md:gap-3">
                  <div className="flex items-center gap-2 md:gap-3 text-xs md:text-sm text-gray-700">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Free Delivery</span>
                  </div>
                  <div className="flex items-center gap-2 md:gap-3 text-xs md:text-sm text-gray-700">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>1-Year Warranty</span>
                  </div>
                  <div className="flex items-center gap-2 md:gap-3 text-xs md:text-sm text-gray-700">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Assembly Included</span>
                  </div>
                  <div className="flex items-center gap-2 md:gap-3 text-xs md:text-sm text-gray-700">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Custom Sizes</span>
                  </div>
                </div>

                {/* Help Link */}
                <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-gray-100 text-center">
                  <p className="text-[10px] md:text-xs text-gray-500 mb-2 md:mb-3">
                    Need help with your order?
                  </p>
                  <a
                    href="https://wa.me/923700476836?text=Hi%20Sheesham%20Furns%2C%20I%20need%20help%20with%20my%20cart."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-4 py-2 md:px-6 md:py-3 bg-green-600 hover:bg-green-700 text-white rounded-sm text-[10px] md:text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
                  >
                    💬 WhatsApp Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}