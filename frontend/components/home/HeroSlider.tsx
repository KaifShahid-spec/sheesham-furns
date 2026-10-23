import Link from "next/link";

export default function HeroSlider() {
  return (
    <section className="relative h-[500px] md:h-[600px] lg:h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80)",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative text-center px-4 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <p className="text-xs md:text-sm text-amber-300 uppercase tracking-[0.4em] mb-6 font-semibold">
          Est. with Pride — Premium Craftsmanship
        </p>

        {/* Main Title — Serif + Italic */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-8 leading-[1.1] tracking-tight">
          Where{" "}
          <em className="italic text-amber-300">Timber</em>
          <br />
          Becomes <em className="italic text-amber-300">Legacy</em>
        </h1>

        {/* Subtitle */}
        <p className="text-base md:text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed mb-10">
          Premium solid Sheesham furniture, bespoke handmade, and handcrafted
          interiors — built from the finest wood, shaped by decades of mastery.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/shop"
            className="px-8 py-4 bg-amber-700 hover:bg-amber-800 text-white font-semibold rounded uppercase tracking-[0.2em] text-sm transition-all duration-300 w-full sm:w-auto"
          >
            Explore Collections
          </Link>
          <Link
            href="/custom-design"
            className="px-8 py-4 border border-white/70 text-white hover:bg-white hover:text-gray-900 font-semibold rounded uppercase tracking-[0.2em] text-sm transition-all duration-300 w-full sm:w-auto"
          >
            Request a Consultation
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 animate-bounce">
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}