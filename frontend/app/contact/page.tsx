"use client";

import { useState } from "react";
import Link from "next/link";
import { API_URL, WHATSAPP_LINK, SHIPPING_CITIES } from "@/lib/constants";

const FAQS = [
  {
    q: "Do you deliver to my city?",
    a: "Yes! We currently deliver free of charge to 8 major cities: Bahawalpur, Lahore, Multan, Faisalabad, Islamabad, Karachi, Rahim Yar Khan, and Sadiqabad. We're expanding to more cities across Pakistan soon.",
  },
  {
    q: "How long does a custom order take?",
    a: "Custom orders typically take 2-4 weeks depending on complexity, size, and finish. Standard pieces are delivered within 2-3 weeks. We keep you updated via WhatsApp throughout.",
  },
  {
    q: "Do you offer cash on delivery (COD)?",
    a: "We require 50% advance payment and 50% on delivery. This ensures we can source premium Sheesham wood and craft your piece to the highest standard.",
  },
  {
    q: "Can I visit your workshop?",
    a: "Absolutely! We love showing customers our workshop in Feroza, Rahim Yar Khan. Please WhatsApp us beforehand to schedule a visit — Mon-Sat, 9 AM to 8 PM.",
  },
  {
    q: "What's the warranty on your furniture?",
    a: "Every piece comes with a 1-year craftsmanship warranty covering manufacturing defects. We stand behind the quality of our work — if anything goes wrong due to our craftsmanship, we'll fix it.",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "Lahore",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email || null,
          subject: `${form.subject}${form.city ? ` [${form.city}]` : ""}`,
          message: form.message,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Failed to send message");
      }

      setSubmitted(true);
      setForm({
        name: "",
        phone: "",
        email: "",
        city: "Lahore",
        subject: "",
        message: "",
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to send message";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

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
            <span className="text-gray-800">Contact Us</span>
          </nav>
          <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-4">
            Get in Touch
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-gray-900 mb-4 leading-tight">
            Contact{" "}
            <em className="italic text-amber-700">Us</em>
          </h1>
          <p className="text-gray-600 text-base md:text-lg max-w-3xl leading-relaxed">
            Questions about an order, a custom piece, or delivery to your city?
            We're here — and we reply fast.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        {/* ============ MAIN GRID ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ---------- LEFT: FORM (2 COLUMNS) ---------- */}
          <div className="lg:col-span-2 space-y-8">
            {/* Contact Form */}
            <div className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-8 md:p-12">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg
                      className="w-10 h-10 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-serif text-gray-900 mb-3">
                    Thank You
                  </h3>
                  <p className="text-gray-600 mb-8 max-w-md mx-auto leading-relaxed">
                    Your message has been sent successfully. We'll be in touch
                    within 2 hours during business hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-8 py-3 bg-amber-700 hover:bg-amber-800 text-white font-semibold rounded-sm uppercase tracking-[0.15em] text-xs transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="mb-6">
                    <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
                      Send a Message
                    </p>
                    <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mb-2">
                      Send Us a{" "}
                      <em className="italic text-amber-700">Message</em>
                    </h2>
                    <p className="text-sm text-gray-500">
                      We reply within 2 hours during business hours.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                        Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        minLength={2}
                        placeholder="Muhammad Ahmed"
                        className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-amber-700 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                        Phone <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        placeholder="03001234567"
                        className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-amber-700 bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-amber-700 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                        City <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="city"
                        value={form.city}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-amber-700 bg-white"
                      >
                        {SHIPPING_CITIES.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                        <option value="Other">Other City</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="e.g., Inquiry about king-size bed"
                      className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-amber-700 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      minLength={10}
                      rows={5}
                      placeholder="Tell us how we can help you..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-amber-700 bg-white"
                    />
                    <p className="text-xs text-gray-500 mt-2">
                      {form.message.length}/10 minimum characters
                    </p>
                  </div>

                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-sm text-sm">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-amber-700 hover:bg-amber-800 disabled:bg-gray-400 text-white font-semibold py-4 rounded-sm transition-colors text-sm uppercase tracking-[0.2em]"
                  >
                    {submitting ? "Sending..." : "Send Message"}
                  </button>

                  <p className="text-xs text-gray-500 text-center">
                    We'll never share your information with third parties.
                  </p>
                </form>
              )}
            </div>

            {/* FAQ Section */}
            <div className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-8 md:p-12">
              <div className="mb-8">
                <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
                  Common Questions
                </p>
                <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mb-2">
                  Frequently Asked{" "}
                  <em className="italic text-amber-700">Questions</em>
                </h2>
                <p className="text-sm text-gray-500">
                  Quick answers to common questions
                </p>
              </div>

              <div className="space-y-3">
                {FAQS.map((faq, idx) => (
                  <div
                    key={idx}
                    className="border border-gray-200 rounded-sm overflow-hidden hover:border-amber-200 transition-colors"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full flex items-center justify-between gap-3 p-5 text-left hover:bg-stone-50 transition-colors"
                    >
                      <span className="font-serif font-bold text-gray-900 text-sm md:text-base">
                        {faq.q}
                      </span>
                      <span
                        className={`text-amber-700 text-xl transition-transform flex-shrink-0 ${
                          openFaq === idx ? "rotate-45" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>
                    {openFaq === idx && (
                      <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-gray-100 text-center">
                <p className="text-sm text-gray-600 mb-4 font-serif italic">
                  Still have questions?
                </p>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-sm text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
                >
                  💬 Ask on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* ---------- RIGHT: MAP (1 COLUMN) ---------- */}
          <div className="space-y-6">
            {/* Map Card */}
            <div className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-hidden sticky top-4">
              <div className="p-6 pb-4 border-b border-gray-100">
                <p className="text-xs text-amber-700 uppercase tracking-[0.3em] font-bold mb-2">
                  Visit Us
                </p>
                <h2 className="font-serif text-xl text-gray-900 mb-3">
                  Visit Our{" "}
                  <em className="italic text-amber-700">Workshop</em>
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Feroza Road, Kandani, 64071
                  <br />
                  Rahim Yar Khan District, Punjab, Pakistan
                </p>
                <p className="text-xs text-gray-500 mt-3 italic">
                  📌 Feroza–Kandani corridor, near BHU Kandani
                </p>
              </div>

              {/* Embedded Map */}
              <div className="aspect-square w-full bg-gray-100">
                <iframe
                  src="https://www.google.com/maps?q=28.8218,70.7668&z=14&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sheesham Furns Workshop Location — Feroza, Rahim Yar Khan"
                />
              </div>

              {/* Coordinates + Directions Button */}
              <div className="p-5 border-t border-gray-100 space-y-3">
                <div className="text-xs text-gray-500 font-mono bg-stone-50 rounded-sm px-3 py-2 tracking-wider">
                  📐 28.8218° N, 70.7668° E
                </div>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=28.8218,70.7668"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center px-4 py-3 bg-amber-700 hover:bg-amber-800 text-white rounded-sm text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
                >
                  🧭 Get Directions
                </a>
              </div>
            </div>

            {/* Quick Contact */}
            <div className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
              <p className="text-xs text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
                Reach Out
              </p>
              <h2 className="font-serif text-lg text-gray-900 mb-5">
                Quick{" "}
                <em className="italic text-amber-700">Contact</em>
              </h2>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 bg-green-50 hover:bg-green-100 border border-green-200 rounded-sm transition-colors mb-3"
              >
                <span className="text-2xl">💬</span>
                <div>
                  <p className="font-serif font-bold text-gray-800 text-sm">
                    WhatsApp Us
                  </p>
                  <p className="text-xs text-gray-500">
                    +92 370 0476836 · 24/7
                  </p>
                </div>
              </a>

              <a
                href="tel:+923700476836"
                className="flex items-center gap-3 p-4 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-sm transition-colors"
              >
                <span className="text-2xl">📞</span>
                <div>
                  <p className="font-serif font-bold text-gray-800 text-sm">
                    Call Us
                  </p>
                  <p className="text-xs text-gray-500">
                    Mon–Sat, 9 AM – 8 PM
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}