"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { Product } from "@/lib/types";
import ProductGrid from "./ProductGrid";

interface RelatedProductsProps {
  categorySlug: string;
  currentProductId: string;
}

export default function RelatedProducts({
  categorySlug,
  currentProductId,
}: RelatedProductsProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRelated() {
      try {
        // Fetch more products (up to 30) from same category
        const data = await api.getProducts({
          category: categorySlug,
          pageSize: 30,
        });

        // Filter out current product
        const others = data.products.filter((p) => p.id !== currentProductId);

        // Shuffle randomly
        const shuffled = [...others].sort(() => Math.random() - 0.5);

        // Take first 6
        setProducts(shuffled.slice(0, 6));
      } catch (error) {
        console.error("Failed to fetch related products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchRelated();
  }, [categorySlug, currentProductId]);

  if (loading || products.length === 0) {
    return null;
  }

  return (
    <section className="mt-20">
      <div className="text-center mb-12">
        <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
          More from {categorySlug}
        </p>
        <h2 className="text-3xl md:text-4xl font-serif text-gray-900">
          You May Also <em className="italic text-amber-700">Like</em>
        </h2>
      </div>

      <ProductGrid products={products} viewMode="grid" />
    </section>
  );
}