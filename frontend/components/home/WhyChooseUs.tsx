const STATS = [
  { value: "25+", label: "Years of Excellence" },
  { value: "4,500+", label: "Projects Delivered" },
  { value: "100%", label: "Solid Wood Promise" },
];

const FEATURES = [
  {
    icon: "🌳",
    title: "100% Pure Sheesham",
    description:
      "Solid Sheesham wood, handpicked and seasoned for durability.",
  },
  {
    icon: "🔨",
    title: "Handcrafted by Artisans",
    description:
      "Each piece is carefully crafted by master artisans from Chiniot.",
  },
  {
    icon: "🚚",
    title: "Free Delivery",
    description: "Free shipping in 8 major cities across Pakistan.",
  },
  {
    icon: "🛡️",
    title: "1-Year Warranty",
    description: "Every piece backed by our craftsmanship guarantee.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-gradient-to-b from-stone-50 to-stone-100">
      {/* ============ STATS BAR ============ */}
      <div className="max-w-5xl mx-auto px-4 py-16 md:py-20">
        <div className="grid grid-cols-3 gap-4 md:gap-8 text-center">
          {STATS.map((stat, idx) => (
            <div key={idx}>
              <p className="text-3xl md:text-5xl lg:text-6xl font-serif text-amber-800 mb-2">
                {stat.value}
              </p>
              <p className="text-xs md:text-sm text-gray-600 uppercase tracking-[0.2em]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ============ FEATURES ============ */}
      <div className="max-w-7xl mx-auto px-4 pb-16 md:pb-24">
        <div className="text-center mb-12">
          <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
            Why Choose Us
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900">
            The Sheesham <em className="italic text-amber-700">Promise</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl md:text-5xl mb-4">{feature.icon}</div>
              <h3 className="font-bold text-gray-800 mb-2 text-base">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}