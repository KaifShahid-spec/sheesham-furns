"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { api } from "@/lib/api";
import type { Product } from "@/lib/types";
import ProductGallery from "@/components/product/ProductGallery";
import ProductInfo from "@/components/product/ProductInfo";
import ProductTabs from "@/components/product/ProductTabs";
import ProductReviews from "@/components/product/ProductReviews";
import RelatedProducts from "@/components/product/RelatedProducts";

export default function ProductDetailPage() {
  const params = useParams();
  const categorySlug = params.category as string;
  const productSlug = params.slug as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      setNotFound(false);
      try {
        const data = await api.getProduct(productSlug);
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [productSlug]);

  if (loading) {
    return (
      <div className="bg-stone-50 min-h-screen flex items-center justify-center py-20">
        <div className="inline-block w-10 h-10 border-4 border-amber-700 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (notFound || !product) {
    return (
      <div className="bg-stone-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center py-20 bg-white rounded-lg border border-dashed border-gray-300">
            <div className="text-5xl mb-4">🔍</div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              Product not found
            </h1>
            <p className="text-gray-600 mb-6">
              The product you're looking for doesn't exist or has been removed.
            </p>
            <Link
              href={`/shop/${categorySlug}`}
              className="inline-block px-6 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded transition-colors"
            >
              Browse {categorySlug}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const description =
    product.full_description ||
    product.short_description ||
    `${product.name} — handcrafted from premium solid Sheesham wood.`;

  return (
    <div className="bg-[#f5f0e8] min-h-screen">
      {/* ============ BREADCRUMB ============ */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <nav className="text-sm text-gray-500">
            <Link href="/" className="hover:text-amber-700">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/shop" className="hover:text-amber-700">
              Shop
            </Link>
            <span className="mx-2">/</span>
            <Link
              href={`/shop/${categorySlug}`}
              className="hover:text-amber-700 capitalize"
            >
              {product.category_name || categorySlug}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-800">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* ============ MAIN CONTENT ============ */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        {/* Product Grid — 60/40 split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Gallery — 60% */}
          <div className="lg:col-span-7">
            <ProductGallery
              images={product.images || []}
              productName={product.name}
            />
          </div>

          {/* Info — 40% */}
          <div className="lg:col-span-5">
            <ProductInfo product={product} />
          </div>
        </div>

        {/* ============ TABS ============ */}
        <div className="mt-16">
          <ProductTabs description={description} productName={product.name} />
        </div>

        {/* ============ REVIEWS ============ */}
        <ProductReviews productId={product.id} productName={product.name} />

        {/* ============ RELATED PRODUCTS ============ */}
        <RelatedProducts
          categorySlug={categorySlug}
          currentProductId={product.id}
        />
      </div>
    </div>
  );
}