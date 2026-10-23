"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { Product } from "@/lib/types";

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeatured() {
      try {
        const data = await api.getFeaturedProducts(24);
        setProducts(data);
      } catch (error) {
        console.error("Failed to load featured products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchFeatured();
  }, []);

  if (loading) {
    return (
      <section className="py-16 md:py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="inline-block w-8 h-8 border-4 border-amber-700 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="py-16 md:py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
            Handpicked for You
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900">
            Featured <em className="italic text-amber-700">Pieces</em>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/shop/${product.category_slug}/${product.slug}`}
              className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Image */}
              <div className="aspect-[4/5] relative bg-gray-100">
                {product.images && product.images[0] ? (
                  <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                    style={{ backgroundImage: `url(${product.images[0]})` }}
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-4xl">
                    🪑
                  </div>
                )}
              </div>

              {/* Info — Only name + category, NO PRICE */}
              <div className="p-4 text-center">
                <p className="text-xs text-amber-700 uppercase tracking-[0.2em] font-semibold mb-2">
                  {product.category_name}
                </p>
                <h3 className="font-serif text-base md:text-lg text-gray-900 group-hover:text-amber-800 transition-colors line-clamp-2">
                  {product.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            href="/shop"
            className="inline-block px-8 py-4 border border-amber-700 text-amber-800 hover:bg-amber-700 hover:text-white font-semibold rounded uppercase tracking-[0.2em] text-sm transition-all duration-300"
          >
            View All Products →
          </Link>
        </div>
      </div>
    </section>
  );
}