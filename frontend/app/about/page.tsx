import Link from "next/link";
import { STORE_ADDRESS, SHIPPING_CITIES, CATEGORIES } from "@/lib/constants";
import BrandReviews from "@/components/about/BrandReviews";

export const metadata = {
  title: "About Us | Sheesham Wood Furniture in Pakistan — Sheesham Furns",
  description:
    "Handcrafted Sheesham wood furniture from Feroza, Rahim Yar Khan — delivered across Pakistan. Custom beds, dining tables, sofas, almarih & more. 100% solid Sheesham wood. 1-year craftsmanship warranty.",
  keywords: [
    "sheesham wood furniture pakistan",
    "handcrafted sheesham furniture",
    "custom furniture rahim yar khan",
    "solid sheesham wood",
    "premium furniture lahore",
    "sheesham furniture manufacturer",
  ],
};

const STATS = [
  { value: "25+", label: "Years of Craftsmanship" },
  { value: "4,500+", label: "Pieces Delivered" },
  { value: "8+", label: "Cities Served" },
  { value: "100%", label: "Solid Sheesham Wood" },
];

const WHY_SHEESHAM = [
  {
    icon: "🛡️",
    title: "Extreme Durability",
    description:
      "One of the hardest woods in the region — naturally resistant to termites, moisture, and daily wear.",
  },
  {
    icon: "✨",
    title: "Timeless Beauty",
    description:
      "Rich, warm tones and unique grain patterns that deepen and glow beautifully with age.",
  },
  {
    icon: "🎨",
    title: "Handcrafted Heritage",
    description:
      "Shaped by master artisans from Chiniot and Punjab using techniques passed down for generations.",
  },
  {
    icon: "🌳",
    title: "Responsibly Sourced",
    description:
      "We buy only from managed forests and trusted local suppliers — sustainability first.",
  },
  {
    icon: "🪵",
    title: "100% Solid Wood",
    description:
      "No veneers, no MDF, no particle board. Ever. Just pure, honest solid Sheesham.",
  },
  {
    icon: "🔨",
    title: "8-Stage Craftsmanship",
    description:
      "Wood selection → seasoning → cutting → joinery → carving → sanding → polishing → QC.",
  },
];

const WHY_CHOOSE_US = [
  {
    icon: "🎨",
    title: "Custom Designs",
    description: "Bring us a photo, sketch, or idea. We'll build it.",
  },
  {
    icon: "🚚",
    title: "Free Delivery",
    description: "Across 8 major cities, and expanding.",
  },
  {
    icon: "💳",
    title: "Secure Payment",
    description: "Easypaisa, JazzCash, Meezan Bank & NayaPay.",
  },
  {
    icon: "🎧",
    title: "24/7 Support",
    description: "Real people, real answers — always here.",
  },
  {
    icon: "🛡️",
    title: "1-Year Warranty",
    description: "Craftsmanship warranty on every piece.",
  },
  {
    icon: "🏛️",
    title: "Heirloom Quality",
    description: "Built with the care and skill that only master craftsmen possess.",
  },
];

const TESTIMONIALS = [
  {
    name: "Muhammad Waseel",
    city: "Rahim Yar Khan",
    quote:
      "The dining table exceeded expectations. Solid wood, beautiful polish, and delivered on time. Highly recommended.",
  },
  {
    name: "Fatima Riaz",
    city: "Faisalabad",
    quote:
      "Ordered a custom king-size bed with Mughal carving. The craftsmanship is exceptional — pure Sheesham, exactly as promised.",
  },
  {
    name: "Muhammad Sohail",
    city: "Islamabad",
    quote:
      "My family has bought three pieces from Sheesham Furns now. Quality that lasts generations — worth every rupee.",
  },
  {
    name: "Ayesha Malik",
    city: "Multan",
    quote:
      "The almarih is stunning. The team was professional, delivery was smooth, and assembly was free. Very impressed.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#f5f0e8] min-h-screen">
      {/* ============ HERO HEADER ============ */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
          <nav className="text-xs text-gray-500 uppercase tracking-[0.2em] mb-4">
            <Link href="/" className="hover:text-amber-700">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-800">About Us</span>
          </nav>
          <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-4">
            Est. with Pride — Premium Craftsmanship
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-gray-900 mb-4 leading-tight">
            About{" "}
            <em className="italic text-amber-700">Sheesham Furns</em>
          </h1>
          <p className="text-gray-600 text-base md:text-lg max-w-3xl leading-relaxed">
            Handcrafted Sheesham Wood Furniture from Feroza, Rahim Yar Khan —
            Delivered Across Pakistan.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-16 md:py-24 space-y-12 md:space-y-16">
        {/* ============ OPENING STATEMENT ============ */}
        <section className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-8 md:p-12">
          <p className="text-2xl md:text-3xl lg:text-4xl font-serif text-gray-900 mb-6 text-center leading-tight">
            At Sheesham Furns, we don't just make furniture.
            <br />
            <em className="italic text-amber-700">We craft heirlooms.</em>
          </p>
          <div className="w-16 h-px bg-amber-700 mx-auto mb-6"></div>
          <p className="text-gray-700 leading-relaxed text-center max-w-3xl mx-auto">
            Born in Feroza, Rahim Yar Khan — at the heart of Punjab's
            woodworking heritage — our workshop brings together master artisans
            trained in the centuries-old traditions of Chiniot woodcraft. Every
            bed, dining table, sofa, and almarih we build is shaped by hand,
            from pure solid Sheesham wood, with no shortcuts and no compromise.
          </p>
        </section>

        {/* ============ STATS ============ */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {STATS.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6 text-center border-t-2 border-amber-700"
            >
              <p className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-amber-800 mb-2">
                {stat.value}
              </p>
              <p className="text-[10px] md:text-xs text-gray-600 uppercase tracking-[0.15em] font-semibold">
                {stat.label}
              </p>
            </div>
          ))}
        </section>

        {/* ============ OUR STORY ============ */}
        <section className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-8 md:p-12">
          <div className="text-center mb-8">
            <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
              Our Journey
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900">
              Our <em className="italic text-amber-700">Story</em>
            </h2>
          </div>

          <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed space-y-5 text-center md:text-left">
            <p>
              Sheesham Furns began with a simple belief:{" "}
              <strong className="text-gray-900">
                Pakistani families deserve furniture that lasts generations —
                not seasons.
              </strong>
            </p>
            <p>
              Frustrated by the flood of particle board and imported
              "look-alike" furniture, we returned to what our grandfathers
              knew: real Sheesham wood, seasoned properly, joined by hand, and
              finished to last a lifetime.
            </p>
            <p>
              Today, from our workshop in Feroza, we serve families in{" "}
              <strong className="text-gray-900">
                {SHIPPING_CITIES.join(", ")}
              </strong>{" "}
              — with delivery rolling out across Pakistan.
            </p>
          </div>
        </section>

        {/* ============ WHY PURE SHEESHAM ============ */}
        <section className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-8 md:p-12">
          <div className="text-center mb-10">
            <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
              The Material
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 mb-4">
              Why Pure{" "}
              <em className="italic text-amber-700">Sheesham Wood?</em>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Sheesham (<em>Dalbergia sissoo</em>) — also known as Indian
              Rosewood — is prized across South Asia for good reason:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {WHY_SHEESHAM.map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="text-3xl flex-shrink-0">{item.icon}</div>
                <div>
                  <h3 className="font-serif font-bold text-gray-900 text-lg mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============ INSIDE OUR WORKSHOP ============ */}
        <section className="bg-gradient-to-br from-amber-50 to-stone-50 border border-amber-200 rounded-sm p-8 md:p-12">
          <div className="text-center mb-6">
            <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
              Our Workshop
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 mb-4">
              Inside Our{" "}
              <em className="italic text-amber-700">Workshop</em>
            </h2>
          </div>
          <p className="flex items-center justify-center gap-2 text-amber-800 font-semibold mb-5 text-sm md:text-base">
            <span>📍</span> {STORE_ADDRESS}
          </p>
          <p className="text-gray-700 leading-relaxed text-center max-w-3xl mx-auto">
            Every piece passes through <strong>8 hands-on stages:</strong>{" "}
            wood selection → natural seasoning → cutting → joinery → carving →
            sanding → polishing → quality check. Nothing leaves our workshop
            unless we'd put it in our own home.
          </p>
        </section>

        {/* ============ WHY FAMILIES CHOOSE US ============ */}
        <section className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-8 md:p-12">
          <div className="text-center mb-10">
            <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
              Our Promise
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900">
              Why Families{" "}
              <em className="italic text-amber-700">Choose Us</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE_US.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-5 rounded-sm bg-stone-50 hover:bg-amber-50 transition-colors border border-gray-100 hover:border-amber-200"
              >
                <div className="text-2xl flex-shrink-0">{item.icon}</div>
                <div>
                  <h3 className="font-serif font-bold text-gray-900 text-sm mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============ TESTIMONIALS ============ */}
        <section className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-8 md:p-12">
          <div className="text-center mb-10">
            <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
              Testimonials
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900">
              What Our Customers{" "}
              <em className="italic text-amber-700">Say</em>
            </h2>
            <p className="text-gray-600 mt-3 text-sm">
              Real reviews from families across Pakistan
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <div
                key={idx}
                className="bg-stone-50 rounded-sm p-6 border border-gray-100 hover:border-amber-200 transition-colors"
              >
                <div className="flex items-center gap-1 mb-3 text-amber-500">
                  {"★★★★★".split("").map((s, i) => (
                    <span key={i}>{s}</span>
                  ))}
                </div>
                <p className="text-sm text-gray-700 italic mb-5 leading-relaxed font-serif">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-700 text-white rounded-full flex items-center justify-center font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-serif font-bold text-gray-800 text-sm">
                      {t.name}
                    </p>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">
                      {t.city}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============ LIVE BRAND REVIEWS ============ */}
        <BrandReviews />

        {/* ============ WARRANTY BANNER ============ */}
        <section className="bg-gradient-to-br from-amber-700 to-amber-800 text-white rounded-sm p-8 md:p-12 text-center shadow-[0_4px_16px_rgba(0,0,0,0.15)]">
          <div className="text-5xl mb-4">🛡️</div>
          <p className="text-xs md:text-sm text-amber-200 uppercase tracking-[0.3em] font-bold mb-3">
            Our Guarantee
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-4">
            1-Year Craftsmanship{" "}
            <em className="italic text-amber-200">Warranty</em>
          </h2>
          <div className="w-16 h-px bg-amber-200 mx-auto mb-6"></div>
          <p className="text-amber-50 max-w-2xl mx-auto leading-relaxed">
            Every piece we craft is backed by our 1-year craftsmanship
            warranty. If anything goes wrong due to our workmanship, we'll make
            it right — no questions asked.
          </p>
        </section>

        {/* ============ CUSTOM DESIGN CTA ============ */}
        <section className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-8 md:p-12 text-center">
          <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
            Bespoke
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 mb-4">
            Have a Custom{" "}
            <em className="italic text-amber-700">Design in Mind?</em>
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Share your vision — a photo, a sketch, or just a rough idea — and
            our craftsmen will bring it to life in pure Sheesham wood.
          </p>
          <Link
            href="/custom-design"
            className="inline-block px-10 py-4 bg-amber-700 hover:bg-amber-800 text-white font-semibold rounded-sm uppercase tracking-[0.2em] text-sm transition-colors"
          >
            Start Custom Design
          </Link>
        </section>

        {/* ============ CATEGORIES QUICK LINKS ============ */}
        <section className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-8 md:p-12">
          <div className="text-center mb-8">
            <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
              Browse
            </p>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900">
              Explore Our{" "}
              <em className="italic text-amber-700">Collections</em>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/shop/${cat.slug}`}
                className="px-5 py-3 bg-stone-50 hover:bg-amber-700 hover:text-white text-gray-700 rounded-sm text-sm font-semibold uppercase tracking-wider transition-colors border border-gray-200 hover:border-amber-700"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}