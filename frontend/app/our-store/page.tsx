import Link from "next/link";
import { WHATSAPP_LINK } from "@/lib/constants";

export const metadata = {
  title: "Visit Our Workshop | Sheesham Furniture in Feroza, Rahim Yar Khan",
  description:
    "Visit our Sheesham furniture workshop in Feroza, Rahim Yar Khan. Open 7 days a week, 8 AM – 10 PM. Book a guided tour, see the wood, meet the artisans.",
  keywords: [
    "sheesham furniture workshop",
    "visit furniture workshop pakistan",
    "rahim yar khan furniture",
    "custom furniture consultation",
    "sheesham wood showroom",
  ],
};

const VISIT_STEPS = [
  {
    step: "01",
    title: "Welcome & Brief",
    description:
      "We start by understanding your project — a single piece, a full home, or a commercial order — and walk you through what's possible.",
  },
  {
    step: "02",
    title: "The Wood Room",
    description:
      "See raw Sheesham stock — seasoned, graded, and ready for crafting. You'll know exactly what wood goes into your piece.",
  },
  {
    step: "03",
    title: "The Workshop Floor",
    description:
      "Watch our artisans at work — joinery, carving, and polishing. See pieces mid-craft and understand the process behind every order.",
  },
  {
    step: "04",
    title: "The Display Area",
    description:
      "Finished pieces, wood samples, and polish options — so you can feel the weight, see the grain, and choose the tone you want.",
  },
  {
    step: "05",
    title: "Design Consultation",
    description:
      "Bring a sketch, photo, or rough idea. We'll discuss dimensions, wood grade, finish, timeline, and pricing — and give you a clear quote before you commit.",
  },
];

const VISIT_FAQS = [
  {
    q: "Do I need an appointment?",
    a: "Walk-ins are welcome any day. Appointments are recommended for guided tours and custom design consultations.",
  },
  {
    q: "Can I see the wood before ordering?",
    a: "Yes — that's the whole point of visiting. You'll see the exact Sheesham stock used for your piece.",
  },
  {
    q: "Can I bring my own design?",
    a: "Absolutely — sketches, photos, or measurements. Our team will guide you through what's possible.",
  },
  {
    q: "Is there parking?",
    a: "Yes, free on-site parking is available.",
  },
  {
    q: "Can I order and pay at the workshop?",
    a: "Yes. You can view, order, and pay on-site — or arrange home delivery.",
  },
  {
    q: "How long does a typical visit take?",
    a: "A standard walkthrough takes 30–45 minutes. If you're planning a custom piece with a full design consultation, allow 1–2 hours. We never rush — take your time.",
  },
];

export default function OurStorePage() {
  const appointmentLink = `${WHATSAPP_LINK}?text=${encodeURIComponent(
    "Hi Sheesham Furns, I'd like to book a workshop visit. Preferred date and time: "
  )}`;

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
            <span className="text-gray-800">Visit Our Workshop</span>
          </nav>
          <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-4">
            Our Workshop
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-gray-900 mb-4 leading-tight">
            Visit Our{" "}
            <em className="italic text-amber-700">Workshop</em>
          </h1>
          <p className="text-gray-600 text-base md:text-lg max-w-3xl leading-relaxed">
            Come see the wood, meet the artisans, and experience the craft in
            person. Our workshop is where every Sheesham Furns piece begins.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 space-y-12 md:space-y-16">
        {/* ============ MAP + HOURS ============ */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map */}
          <div className="lg:col-span-2 bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-hidden">
            <div className="aspect-video w-full bg-gray-100">
              <iframe
                src="https://www.google.com/maps?q=28.8218,70.7668&z=14&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sheesham Furns Workshop Location"
              />
            </div>
          </div>

          {/* Visiting Hours */}
          <div className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-8 flex flex-col">
            <div className="text-4xl mb-4">🕒</div>
            <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
              Opening Hours
            </p>
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mb-4">
              Visiting{" "}
              <em className="italic text-amber-700">Hours</em>
            </h2>
            <p className="text-base text-gray-700 mb-6">
              Open <strong>7 days a week</strong>
            </p>
            <div className="bg-amber-50 border border-amber-200 rounded-sm p-5 mb-6">
              <p className="text-2xl md:text-3xl font-serif font-bold text-amber-900">
                8:00 AM – 10:00 PM
              </p>
              <p className="text-xs text-amber-800 mt-2 uppercase tracking-wider">
                Pakistan Time (PKT)
              </p>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mt-auto italic">
              Walk-ins welcome any day. For guided tours or custom design
              consultations, we recommend booking ahead.
            </p>
          </div>
        </section>

        {/* ============ BOOK AN APPOINTMENT ============ */}
        <section className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="text-4xl mb-4">📅</div>
              <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
                Plan Your Visit
              </p>
              <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-5">
                Book an{" "}
                <em className="italic text-amber-700">Appointment</em>
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Walk-ins are welcome any day. For a{" "}
                <strong>guided tour or custom design consultation</strong>, we
                recommend booking ahead — so our team can prepare wood samples,
                finish options, and design references for your project.
              </p>
              <p className="font-serif font-bold text-gray-800 mb-4">
                We'll have ready for your visit:
              </p>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-amber-700 font-bold">✓</span>
                  <span>Sheesham wood samples (grades and tones)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-700 font-bold">✓</span>
                  <span>Finish and polish options</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-700 font-bold">✓</span>
                  <span>Reference designs matching your brief</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-700 font-bold">✓</span>
                  <span>Measurement guide for your space</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-stone-50 border border-amber-200 rounded-sm p-8 md:p-10">
              <div className="text-3xl mb-4">📲</div>
              <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
                Reserve Your Spot
              </p>
              <h3 className="text-2xl font-serif text-gray-900 mb-4">
                Request an{" "}
                <em className="italic text-amber-700">Appointment</em>
              </h3>
              <a
                href={appointmentLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center px-6 py-4 bg-amber-700 hover:bg-amber-800 text-white rounded-sm font-semibold transition-colors uppercase tracking-[0.15em] text-sm"
              >
                Book via WhatsApp
              </a>
              <p className="text-xs text-gray-600 text-center mt-4 italic">
                Share your preferred date and time — we'll confirm within a few
                hours.
              </p>
            </div>
          </div>
        </section>

        {/* ============ WHAT TO EXPECT ============ */}
        <section className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-8 md:p-12">
          <div className="text-center mb-12">
            <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
              The Experience
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 mb-4">
              What to Expect{" "}
              <em className="italic text-amber-700">When You Visit</em>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A guided walkthrough of our workshop — from raw wood to finished
              piece.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {VISIT_STEPS.map((item, idx) => (
              <div
                key={idx}
                className="bg-stone-50 rounded-sm p-6 border border-gray-100 hover:border-amber-200 hover:bg-amber-50 transition-colors"
              >
                <div className="w-12 h-12 bg-amber-700 text-white rounded-full flex items-center justify-center font-serif font-bold text-lg mb-4">
                  {item.step}
                </div>
                <h3 className="font-serif font-bold text-gray-900 text-base mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ============ VISIT FAQ ============ */}
        <section className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-8 md:p-12">
          <div className="text-center mb-12">
            <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
              Common Questions
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 mb-4">
              Before You{" "}
              <em className="italic text-amber-700">Visit</em>
            </h2>
            <p className="text-gray-600 text-sm">
              Quick answers to common questions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {VISIT_FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="bg-stone-50 rounded-sm p-6 border border-gray-100 hover:border-amber-200 transition-colors"
              >
                <h3 className="font-serif font-bold text-gray-900 text-base mb-3 flex items-start gap-2">
                  <span className="text-amber-700 flex-shrink-0">Q.</span>
                  {faq.q}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ============ PLANNING YOUR VISIT — CONTACT CTA ============ */}
        <section className="bg-gradient-to-br from-amber-700 to-amber-800 text-white rounded-sm p-8 md:p-12 text-center shadow-[0_4px_16px_rgba(0,0,0,0.15)]">
          <div className="text-5xl mb-4">📞</div>
          <p className="text-xs md:text-sm text-amber-200 uppercase tracking-[0.3em] font-bold mb-3">
            Get in Touch
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-5">
            Planning Your{" "}
            <em className="italic text-amber-200">Visit?</em>
          </h2>
          <div className="w-16 h-px bg-amber-200 mx-auto mb-6"></div>
          <p className="text-amber-50 max-w-2xl mx-auto mb-8 leading-relaxed">
            For anything else — general questions, order inquiries, or delivery
            information — visit our Contact page.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-white text-amber-800 hover:bg-amber-50 font-semibold rounded-sm transition-colors uppercase tracking-[0.2em] text-sm"
          >
            Go to Contact Us
          </Link>
        </section>
      </div>
    </div>
  );
}