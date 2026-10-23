import ProductCard from "./ProductCard";
import type { Product } from "@/lib/types";

interface ProductGridProps {
  products: Product[];
  viewMode?: "grid" | "list";
}

export default function ProductGrid({
  products,
  viewMode = "list",
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-lg border border-dashed border-gray-300">
        <div className="text-5xl mb-4">🔍</div>
        <h3 className="text-lg font-semibold text-gray-700 mb-2">
          No products found
        </h3>
        <p className="text-gray-500 text-sm">
          Try adjusting your filters or check back later.
        </p>
      </div>
    );
  }

  // ============ GRID VIEW ============
  if (viewMode === "grid") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} viewMode="grid" />
        ))}
      </div>
    );
  }

  // ============ LIST VIEW (Default — Wooden Hut Style) ============
  return (
    <div className="space-y-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} viewMode="list" />
      ))}
    </div>
  );
}