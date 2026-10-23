import Link from "next/link";
import type { Product } from "@/lib/types";
import { WHATSAPP_LINK } from "@/lib/constants";

interface ProductCardProps {
  product: Product;
  viewMode?: "grid" | "list";
}

export default function ProductCard({
  product,
  viewMode = "grid",
}: ProductCardProps) {
  const imageUrl = product.images && product.images[0] ? product.images[0] : null;
  const categorySlug = product.category_slug || "shop";
  const productUrl = `/shop/${categorySlug}/${product.slug}`;

  const whatsappMessage = encodeURIComponent(
    `Hi Sheesham Furns, I'm interested in "${product.name}". Please share details.`
  );
  const whatsappUrl = `${WHATSAPP_LINK}?text=${whatsappMessage}`;

  // ============ GRID VIEW ============
  if (viewMode === "grid") {
    return (
      <div className="bg-white rounded-sm overflow-hidden shadow-[0_1px_4px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-all duration-300 flex flex-col h-full">
        {/* Image — fixed height, no padding, full contain */}
        <Link href={productUrl} className="block shrink-0">
          <div className="h-64 md:h-72 relative bg-stone-100 flex items-center justify-center">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={product.name}
                className="w-full h-full object-contain transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
            ) : (
              <div className="text-gray-400 text-5xl">🪑</div>
            )}
          </div>
        </Link>

        {/* Info */}
        <div className="p-5 md:p-6 flex flex-col flex-grow">
          <p className="text-[10px] md:text-xs font-bold text-amber-700 uppercase tracking-[0.2em] mb-3">
            {product.material?.split(" ").slice(-2).join(" ").toUpperCase() ||
              "SHEESHAM WOOD"}
          </p>

          <Link href={productUrl}>
            <h3 className="text-xl md:text-2xl font-serif text-gray-900 mb-3 hover:text-amber-800 transition-colors leading-tight line-clamp-2">
              {product.name}
            </h3>
          </Link>

          {product.short_description && (
            <p className="text-sm text-gray-600 leading-relaxed mb-5 line-clamp-2">
              {product.short_description}
            </p>
          )}

          <div className="space-y-2.5 mt-auto">
            <Link
              href={productUrl}
              className="block w-full text-center px-4 py-3 border border-amber-700 text-amber-800 hover:bg-amber-700 hover:text-white font-semibold text-xs rounded-sm transition-all duration-300 uppercase tracking-[0.15em]"
            >
              View Details →
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full text-center px-4 py-3 border border-green-600 text-green-700 hover:bg-green-600 hover:text-white font-semibold text-xs rounded-sm transition-all duration-300 uppercase tracking-[0.15em]"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Contact Us
            </a>
          </div>
        </div>
      </div>
    );
  }

  // ============ LIST VIEW ============
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.12)] transition-all duration-300">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <Link href={productUrl} className="block">
          <div className="h-64 md:h-full md:min-h-[320px] relative bg-stone-100 flex items-center justify-center">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={product.name}
                className="w-full h-full object-contain transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
            ) : (
              <div className="text-gray-400 text-6xl">🪑</div>
            )}
          </div>
        </Link>

        <div className="p-6 md:p-8 flex flex-col justify-center">
          <p className="text-xs font-bold text-amber-700 uppercase tracking-[0.2em] mb-3">
            {product.material?.split(" ").slice(-2).join(" ").toUpperCase() ||
              "SHEESHAM WOOD"}
          </p>

          <Link href={productUrl}>
            <h3 className="text-2xl md:text-3xl font-serif text-gray-900 mb-4 hover:text-amber-800 transition-colors leading-tight">
              {product.name}
            </h3>
          </Link>

          {product.short_description && (
            <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-6 line-clamp-3">
              {product.short_description}
            </p>
          )}

          <div className="space-y-2.5">
            <Link
              href={productUrl}
              className="block w-full text-center px-4 py-3 border border-amber-700 text-amber-800 hover:bg-amber-700 hover:text-white font-semibold text-xs rounded-sm transition-all duration-300 uppercase tracking-[0.15em]"
            >
              View Details →
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full text-center px-4 py-3 border border-green-600 text-green-700 hover:bg-green-600 hover:text-white font-semibold text-xs rounded-sm transition-all duration-300 uppercase tracking-[0.15em]"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}