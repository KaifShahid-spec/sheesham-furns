import Link from "next/link";
import { CATEGORIES } from "@/lib/constants";

// ⚠️ Real category images from Supabase Storage
const CATEGORY_IMAGES: Record<string, string> = {
  beds: "https://cuuflutdgkchqtdmudls.supabase.co/storage/v1/object/public/sheesham-images/categories/bed.webp",
  sofas:
    "https://cuuflutdgkchqtdmudls.supabase.co/storage/v1/object/public/sheesham-images/categories/sofa.webp",
  "dining-tables":
    "https://cuuflutdgkchqtdmudls.supabase.co/storage/v1/object/public/sheesham-images/categories/dining%20table.webp",
  almarih:
    "https://cuuflutdgkchqtdmudls.supabase.co/storage/v1/object/public/sheesham-images/categories/almarih.jpg",
  "dressing-tables":
    "https://cuuflutdgkchqtdmudls.supabase.co/storage/v1/object/public/sheesham-images/categories/dressingtable.webp",
  doors:
    "https://cuuflutdgkchqtdmudls.supabase.co/storage/v1/object/public/sheesham-images/categories/door.jpg",
};

export default function CategoryTiles() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
            What We Create
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900">
            Our <em className="italic text-amber-700">Collections</em>
          </h2>
        </div>

        {/* Grid — 2 columns on mobile, 3 on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/shop/${cat.slug}`}
              className="group relative overflow-hidden rounded-lg shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="aspect-[4/5] relative">
                <div
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                  style={{
                    backgroundImage: `url(${CATEGORY_IMAGES[cat.slug]})`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-center">
                  <h3 className="text-white font-serif text-xl md:text-2xl lg:text-3xl mb-1">
                    {cat.name}
                  </h3>
                  <p className="text-amber-300 text-xs uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    Explore →
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}