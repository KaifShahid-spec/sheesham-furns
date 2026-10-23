"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import type { Product, Category } from "@/lib/types";
import ProductGrid from "@/components/product/ProductGrid";

function CategoryContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const categorySlug = params.category as string;
  const urlSearch = searchParams.get("search") || "";

  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  const [page, setPage] = useState(1);
  const pageSize = 12;

  useEffect(() => {
    async function fetchCategory() {
      try {
        const data = await api.getCategory(categorySlug);
        setCategory(data);
      } catch (error) {
        console.error("Failed to fetch category:", error);
      }
    }
    fetchCategory();
  }, [categorySlug]);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        const data = await api.getProducts({
          category: categorySlug,
          search: urlSearch || undefined,
          sortBy: "display_order",
          page,
          pageSize,
        });
        setProducts(data.products);
        setTotal(data.total);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [categorySlug, urlSearch, page]);

  const totalPages = Math.ceil(total / pageSize);

  return (
    <div className="bg-[#f5f0e8] min-h-screen">
      {/* ============ HERO HEADER ============ */}
      <div className="relative h-[400px] md:h-[450px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${
              category?.image_url ||
              "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1920&q=80"
            })`,
          }}
        >
          <div className="absolute inset-0 bg-black/55"></div>
        </div>

        <div className="relative text-center px-4 max-w-4xl mx-auto">
          <p className="text-xs md:text-sm text-amber-300 uppercase tracking-[0.3em] mb-4 font-semibold">
            Collections /{" "}
            <span className="text-white">
              {category?.name || categorySlug}
            </span>
          </p>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 leading-tight">
            Serene{" "}
            <em className="italic text-amber-300">
              {category?.name || categorySlug}
            </em>
          </h1>

          <p className="text-base md:text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed mb-8">
            {category?.description ||
              `Transform your home with our handcrafted ${categorySlug}.`}
          </p>

          <div className="text-amber-300 text-xs md:text-sm uppercase tracking-[0.25em] font-semibold">
            Explore Collection ↓
          </div>
        </div>
      </div>

      {/* ============ EXPLORE VARIETIES TITLE ============ */}
      <div className="text-center py-16 md:py-20 bg-[#f5f0e8]">
        <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.35em] font-bold mb-3">
          Sanctuary Essentials
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900">
          Explore <em className="italic text-amber-700">Varieties</em>
        </h2>
      </div>

      {/* ============ SEARCH INDICATOR ============ */}
      {urlSearch && (
        <div className="max-w-7xl mx-auto px-4 pb-6">
          <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 flex items-center justify-between gap-3 flex-wrap">
            <p className="text-sm text-amber-900">
              🔍 Showing results for:{" "}
              <strong>&ldquo;{urlSearch}&rdquo;</strong>
            </p>
            <Link
              href={`/shop/${categorySlug}`}
              className="text-xs text-amber-700 hover:underline font-semibold"
            >
              Clear Search ×
            </Link>
          </div>
        </div>
      )}

      {/* ============ PRODUCTS — 3-Column Grid ============ */}
      <div className="max-w-7xl mx-auto px-4 pb-16 md:pb-24">
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block w-10 h-10 border-4 border-amber-700 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <>
            {/* Grid view — 3 columns (Wooden Hut style) */}
            <ProductGrid products={products} viewMode="grid" />

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-16">
                <button
                  onClick={() => {
                    setPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  disabled={page === 1}
                  className="px-6 py-3 bg-white border border-gray-300 rounded text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-stone-50 transition-colors uppercase tracking-[0.15em] font-semibold"
                >
                  ← Previous
                </button>
                <span className="px-6 py-3 text-sm text-gray-600 uppercase tracking-[0.15em] font-semibold">
                  {page} / {totalPages}
                </span>
                <button
                  onClick={() => {
                    setPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  disabled={page === totalPages}
                  className="px-6 py-3 bg-white border border-gray-300 rounded text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-stone-50 transition-colors uppercase tracking-[0.15em] font-semibold"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function CategoryPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-[#f5f0e8] min-h-screen flex items-center justify-center">
          <div className="inline-block w-10 h-10 border-4 border-amber-700 border-t-transparent rounded-full animate-spin"></div>
        </div>
      }
    >
      <CategoryContent />
    </Suspense>
  );
}