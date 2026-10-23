import Link from "next/link";
import CustomDesignForm from "@/components/custom/CustomDesignForm";

export const metadata = {
  title: "Custom Furniture Design | Sheesham Furns",
  description:
    "Share your custom Sheesham furniture design and we'll craft it for you. Upload reference images, describe your vision, and get a quote.",
};

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: "🎨",
    title: "Share Your Vision",
    description:
      "Upload reference images, describe your design, and tell us your budget. The more details, the better.",
  },
  {
    step: "02",
    icon: "💰",
    title: "Get a Quote",
    description:
      "Our team reviews your request and sends you a detailed quote within 48 hours, including timeline.",
  },
  {
    step: "03",
    icon: "🛠️",
    title: "We Craft It",
    description:
      "Master artisans handcraft your piece from premium solid Sheesham wood. We keep you updated throughout.",
  },
  {
    step: "04",
    icon: "🚚",
    title: "Delivered to You",
    description:
      "Free delivery to 8 major cities. Our team assembles and sets up your piece at your home.",
  },
];

export default function CustomDesignPage() {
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
            <span className="text-gray-800">Custom Design</span>
          </nav>
          <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-4">
            Bespoke Craftsmanship
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-gray-900 mb-4 leading-tight">
            Custom Furniture{" "}
            <em className="italic text-amber-700">Design</em>
          </h1>
          <p className="text-gray-600 text-base md:text-lg max-w-3xl leading-relaxed">
            Have a specific design in mind? Share it with us — upload reference
            images, describe your vision, and our master artisans will craft it
            for you from premium solid Sheesham wood.
          </p>
        </div>
      </div>

      {/* ============ FORM SECTION ============ */}
      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        <div className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-8 md:p-12 mb-16">
          <div className="text-center mb-10">
            <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
              Start Your Project
            </p>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-3">
              Tell Us What You{" "}
              <em className="italic text-amber-700">Want</em>
            </h2>
            <p className="text-gray-600 text-sm max-w-2xl mx-auto">
              Fill out the form below with your design details. We'll review
              and get back to you with a quote.
            </p>
          </div>

          <CustomDesignForm />
        </div>

        {/* ============ HOW IT WORKS ============ */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
              The Process
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 mb-4">
              How It{" "}
              <em className="italic text-amber-700">Works</em>
            </h2>
            <p className="text-gray-600 text-sm max-w-2xl mx-auto">
              From your idea to your home — a simple 4-step process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {HOW_IT_WORKS.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6 md:p-8 hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-amber-700 text-white rounded-sm flex items-center justify-center font-serif font-bold text-lg flex-shrink-0">
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <div className="text-3xl mb-3">{item.icon}</div>
                    <h3 className="font-serif font-bold text-gray-900 text-lg mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ============ WHY CUSTOM ============ */}
        <div className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-8 md:p-12 mb-16">
          <div className="text-center mb-10">
            <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
              Why Custom?
            </p>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900">
              Perfectly{" "}
              <em className="italic text-amber-700">Yours</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-5">
              <div className="text-4xl mb-3">📐</div>
              <h3 className="font-serif font-bold text-gray-900 mb-2">
                Exact Dimensions
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Built to fit your exact space — no compromises.
              </p>
            </div>
            <div className="text-center p-5">
              <div className="text-4xl mb-3">🎨</div>
              <h3 className="font-serif font-bold text-gray-900 mb-2">
                Your Design
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Bring us a sketch, photo, or Pinterest idea.
              </p>
            </div>
            <div className="text-center p-5">
              <div className="text-4xl mb-3">🌳</div>
              <h3 className="font-serif font-bold text-gray-900 mb-2">
                Premium Materials
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Solid Sheesham wood, handcrafted by master artisans.
              </p>
            </div>
          </div>
        </div>

        {/* ============ CTA ============ */}
        <div className="bg-gradient-to-br from-amber-700 to-amber-800 text-white rounded-sm p-8 md:p-12 text-center shadow-[0_4px_16px_rgba(0,0,0,0.15)]">
          <div className="text-5xl mb-4">💬</div>
          <p className="text-xs md:text-sm text-amber-200 uppercase tracking-[0.3em] font-bold mb-3">
            Prefer to Chat?
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-5">
            Talk to Our{" "}
            <em className="italic text-amber-200">Team</em>
          </h2>
          <div className="w-16 h-px bg-amber-200 mx-auto mb-6"></div>
          <p className="text-amber-50 max-w-2xl mx-auto mb-8 leading-relaxed">
            Have questions before you start? Send us a WhatsApp message and
            we'll respond within 2 hours during business hours.
          </p>
          <a
            href="https://wa.me/923700476836?text=Hi%20Sheesham%20Furns%2C%20I%20have%20a%20custom%20design%20inquiry."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-white text-amber-800 hover:bg-amber-50 font-semibold rounded-sm transition-colors uppercase tracking-[0.2em] text-sm"
          >
            📲 Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}