import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/constants";

const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}&su=Privacy%20Inquiry%20-%20Sheesham%20Furns`;

export const metadata = {
  title: "Privacy Policy | Sheesham Furns",
  description:
    "Learn how Sheesham Furns collects, uses, and protects your personal information. Our privacy commitment to customers across Pakistan.",
};

export default function PrivacyPolicyPage() {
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
            <span className="text-gray-800">Privacy Policy</span>
          </nav>
          <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-4">
            Legal
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-gray-900 mb-4 leading-tight">
            Privacy{" "}
            <em className="italic text-amber-700">Policy</em>
          </h1>
          <p className="text-gray-600 text-base md:text-lg max-w-3xl leading-relaxed">
            Your trust matters to us. Here's how we handle your personal
            information.
          </p>
        </div>
      </div>

      {/* ============ CONTENT ============ */}
      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        <div className="bg-white rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-8 md:p-12">
          <p className="text-sm text-gray-500 mb-8 uppercase tracking-wider">
            Last Updated: October 2026
          </p>

          <div className="prose prose-sm max-w-none text-gray-700">
            {/* 1. Information We Collect */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4 first:mt-0">
              1.{" "}
              <em className="italic text-amber-700">
                Information We Collect
              </em>
            </h2>
            <p>
              We collect information you provide when placing orders,
              submitting custom design requests, or contacting us — including
              your name, phone number, email address, and shipping address.
            </p>

            {/* 2. How We Use Your Information */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              2.{" "}
              <em className="italic text-amber-700">
                How We Use Your Information
              </em>
            </h2>
            <p>
              We use your information to process orders, deliver furniture,
              respond to enquiries, and improve our services. We do not sell
              your data to third parties.
            </p>

            {/* 3. Data Security */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              3. <em className="italic text-amber-700">Data Security</em>
            </h2>
            <p>
              We implement appropriate security measures to protect your
              personal information. Our database is securely hosted on
              Supabase.
            </p>

            {/* 4. Payment Information */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              4.{" "}
              <em className="italic text-amber-700">Payment Information</em>
            </h2>
            <p>
              We accept payments via Easypaisa, JazzCash, Meezan Bank, and
              NayaPay. We do not store your payment credentials on our servers.
            </p>

            {/* 5. Cookies */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              5. <em className="italic text-amber-700">Cookies</em>
            </h2>
            <p>
              Our website uses cookies to enhance your browsing experience and
              for cart functionality.
            </p>

            {/* 6. Contact Us */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              6. <em className="italic text-amber-700">Contact Us</em>
            </h2>
            <p>
              For privacy-related questions, contact us at{" "}
              <a
                href={GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-700 hover:underline font-semibold"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>

            {/* Contact CTA Box */}
            <div className="mt-8 p-6 bg-gradient-to-br from-amber-50 to-stone-50 border border-amber-200 rounded-sm not-prose">
              <p className="text-xs text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
                Questions?
              </p>
              <p className="text-gray-700 mb-5 leading-relaxed">
                For any questions about our Privacy Policy or how we handle
                your data, our team is here to help.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-amber-700 hover:bg-amber-800 text-white font-semibold rounded-sm transition-colors uppercase tracking-[0.15em] text-xs"
              >
                📩 Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}