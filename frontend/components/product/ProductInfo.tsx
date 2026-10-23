"use client";

import Link from "next/link";
import type { Product } from "@/lib/types";
import { WHATSAPP_LINK } from "@/lib/constants";
import { useCart } from "@/context/CartContext";

interface ProductInfoProps {
  product: Product;
}

export default function ProductInfo({ product }: ProductInfoProps) {
  const { addItem } = useCart();

  const whatsappMessage = encodeURIComponent(
    `Hi Sheesham Furns, I'm interested in "${product.name}". Please share the price and details.`
  );
  const whatsappUrl = `${WHATSAPP_LINK}?text=${whatsappMessage}`;

  const handleAddToWishlist = () => {
    addItem({
      productId: product.id,
      productName: product.name,
      productSlug: product.slug,
      categorySlug: product.category_slug || "shop",
      price: product.price_min || 0,
      quantity: 1,
      imageUrl: product.images?.[0],
    });
  };

  return (
    <div className="space-y-5 md:space-y-6">
      
      {/* Product Name */}
      <h1 className="text-2xl md:text-4xl lg:text-5xl font-serif text-gray-900 leading-tight">
        {product.name}
      </h1>

      {/* Price on Request Box */}
      <div className="bg-gradient-to-r from-amber-50 to-stone-50 border-l-4 border-amber-700 py-4 px-4 md:px-6 rounded-r-lg">
        <div className="flex items-center gap-2 mb-2">
          <svg className="w-5 h-5 md:w-6 md:h-6 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <p className="text-lg md:text-2xl font-serif font-semibold text-amber-900 tracking-wide">
            Price on Request
          </p>
        </div>
        <p className="text-xs md:text-sm text-gray-700 leading-relaxed pl-7 md:pl-9">
          Final price depends on <strong>size, finish, and customization</strong>. Contact us for a personalized quote.
        </p>
      </div>

      {/* Specs Table - Stacked on mobile */}
      <div className="border-t border-b border-gray-200 divide-y divide-gray-100">
        {product.material && (
          <div className="flex flex-col md:flex-row md:justify-between py-3 md:py-4">
            <span className="text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-[0.2em] mb-1 md:mb-0">Material</span>
            <span className="text-sm text-gray-900 font-medium md:text-right">{product.material}</span>
          </div>
        )}
        {product.dimensions && (
          <div className="flex flex-col md:flex-row md:justify-between py-3 md:py-4">
            <span className="text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-[0.2em] mb-1 md:mb-0">Dimensions</span>
            <span className="text-sm text-gray-900 font-medium md:text-right">{product.dimensions}</span>
          </div>
        )}
        {product.finish && (
          <div className="flex flex-col md:flex-row md:justify-between py-3 md:py-4">
            <span className="text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-[0.2em] mb-1 md:mb-0">Finish</span>
            <span className="text-sm text-gray-900 font-medium md:text-right">{product.finish}</span>
          </div>
        )}
      </div>

      {/* Buttons Stacked properly */}
      <div className="space-y-3">
        <button
          onClick={handleAddToWishlist}
          className="flex items-center justify-center gap-2 w-full border-2 border-amber-700 text-amber-800 hover:bg-amber-700 hover:text-white font-semibold py-3 md:py-4 px-4 rounded-lg transition-all duration-300 uppercase tracking-[0.15em] text-xs md:text-sm"
        >
          <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          Add to Wishlist
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 md:py-4 px-4 rounded-lg transition-all duration-300 uppercase tracking-[0.15em] text-xs md:text-sm shadow-md"
        >
          <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Request Quote on WhatsApp
        </a>
      </div>

      {/* Trust badges */}
      <div className="grid grid-cols-2 gap-2 md:gap-3 pt-4 md:pt-6 border-t border-gray-200">
        <div className="flex items-center gap-1.5 md:gap-2 text-xs md:text-sm text-gray-700">
          <svg className="w-4 h-4 md:w-5 md:h-5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          Free Delivery
        </div>
        <div className="flex items-center gap-1.5 md:gap-2 text-xs md:text-sm text-gray-700">
          <svg className="w-4 h-4 md:w-5 md:h-5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          1-Year Warranty
        </div>
        {/* ... (baki 2 badges same rahenge) */}
      </div>
    </div>
  );
}