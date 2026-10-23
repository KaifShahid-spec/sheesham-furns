import Link from "next/link";

export const metadata = {
  title: "Returns & Refund Policy | Sheesham Furns",
  description:
    "Read Sheesham Furns Returns & Refund Policy. Learn about return windows, refund process, damaged items, and warranty claims for handcrafted Sheesham furniture.",
};

export default function ReturnsRefundPolicyPage() {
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
            <span className="text-gray-800">Returns & Refund Policy</span>
          </nav>
          <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-4">
            Legal
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-gray-900 mb-4 leading-tight">
            Returns &{" "}
            <em className="italic text-amber-700">Refunds</em>
          </h1>
          <p className="text-gray-600 text-base md:text-lg max-w-3xl leading-relaxed">
            Everything you need to know about returning or refunding your
            Sheesham Furns furniture.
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
            {/* 1. Introduction */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4 first:mt-0">
              1. <em className="italic text-amber-700">Introduction</em>
            </h2>
            <p>
              At Sheesham Furns, we take pride in every piece we craft. If
              you're not completely satisfied with your purchase, we're here to
              help. This Returns & Refund Policy explains your rights and our
              obligations regarding returns, refunds, and exchanges.
            </p>
            <p className="mt-3">
              By placing an order with Sheesham Furns, you agree to the terms
              outlined in this policy.
            </p>

            {/* 2. Eligibility for Returns */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              2.{" "}
              <em className="italic text-amber-700">
                Eligibility for Returns
              </em>
            </h2>
            <p>
              To be eligible for a return, the item must meet the following
              conditions:
            </p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>
                The item is <strong>unused, undamaged, and in original condition</strong>.
              </li>
              <li>
                The original packaging is intact (where applicable).
              </li>
              <li>
                You have <strong>proof of purchase</strong> (order number or receipt).
              </li>
              <li>
                The return is initiated within the <strong>return window</strong>.
              </li>
            </ul>

            {/* 3. Return Window */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              3. <em className="italic text-amber-700">Return Window</em>
            </h2>
            <p>
              You may request a return within{" "}
              <strong>7 days of delivery</strong> for ready-made items.
            </p>

            {/* Highlighted Return Window Box */}
            <div className="mt-6 p-6 md:p-8 bg-gradient-to-br from-amber-700 to-amber-800 rounded-sm shadow-[0_4px_16px_rgba(0,0,0,0.15)] not-prose">
              <div className="text-4xl mb-4">📅</div>
              <p className="text-xs text-amber-200 uppercase tracking-[0.3em] font-bold mb-3">
                Return Window
              </p>
              <h3 className="text-2xl md:text-3xl font-serif text-white mb-4 leading-tight">
                7 Days from Delivery
              </h3>
              <div className="w-16 h-px bg-amber-200 mb-5"></div>
              <p className="text-amber-50 leading-relaxed">
                For <strong className="text-white">ready-made items</strong>, you may
                request a return within{" "}
                <strong className="text-white">7 days</strong> of delivery.
                Custom-designed pieces are{" "}
                <strong className="text-white">non-returnable</strong>.
              </p>
            </div>

            <p className="mt-6">
              To initiate a return, contact us via WhatsApp or email with your
              order number and reason for return.
            </p>

            {/* 4. Non-Returnable Items */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              4.{" "}
              <em className="italic text-amber-700">Non-Returnable Items</em>
            </h2>
            <p>The following items cannot be returned or refunded:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>
                <strong>Custom-designed pieces</strong> — made specifically
                for you and cannot be resold.
              </li>
              <li>
                <strong>Items marked "Final Sale"</strong> — clearance or
                discounted items.
              </li>
              <li>
                <strong>Items damaged due to customer misuse</strong> — including
                improper care or accidents.
              </li>
              <li>
                <strong>Items modified by the customer</strong> or a third
                party after delivery.
              </li>
            </ul>

            {/* 5. Damaged or Defective Items */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              5.{" "}
              <em className="italic text-amber-700">
                Damaged or Defective Items
              </em>
            </h2>
            <p>
              If your item arrives damaged or has a manufacturing defect:
            </p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>
                Notify us within <strong>48 hours</strong> of delivery with
                photos or video evidence.
              </li>
              <li>
                We will <strong>repair, replace, or refund</strong> — at our
                discretion, based on the nature of the issue.
              </li>
              <li>
                For valid claims, we cover all return shipping costs.
              </li>
            </ul>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              How to Report Damage:
            </p>
            <ol className="list-decimal pl-6 space-y-1 mt-2">
              <li>
                Take clear photos of the damage from multiple angles.
              </li>
              <li>
                Send photos via WhatsApp at{" "}
                <a
                  href="https://wa.me/923700476836"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-700 hover:underline font-semibold"
                >
                  +92 370 0476836
                </a>{" "}
                along with your order number.
              </li>
              <li>
                Our team will respond within 24 hours with next steps.
              </li>
            </ol>

            {/* 6. Refund Process */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              6. <em className="italic text-amber-700">Refund Process</em>
            </h2>
            <p>Once your return is approved:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>
                We'll inspect the returned item upon receipt.
              </li>
              <li>
                Approved refunds are processed within{" "}
                <strong>7–14 business days</strong>.
              </li>
              <li>
                Refunds are issued via the <strong>original payment method</strong>{" "}
                (Easypaisa, JazzCash, Meezan Bank, or NayaPay).
              </li>
              <li>
                You'll receive a confirmation once the refund is processed.
              </li>
            </ul>

            {/* 7. Return Shipping */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              7. <em className="italic text-amber-700">Return Shipping</em>
            </h2>
            <p>Return shipping costs depend on the reason for return:</p>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              A. Our Fault (Damage or Defect):
            </p>
            <p>
              We cover <strong>100% of return shipping costs</strong>. You
              don't pay anything.
            </p>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              B. Customer Preference (Change of Mind):
            </p>
            <p>
              For approved returns due to personal preference, the{" "}
              <strong>customer is responsible for return shipping costs</strong>.
            </p>

            {/* 8. Custom Orders */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              8. <em className="italic text-amber-700">Custom Orders</em>
            </h2>
            <p>
              Custom-designed pieces are{" "}
              <strong>non-returnable and non-refundable</strong>, as they are
              made specifically for you and cannot be resold.
            </p>
            <p className="mt-3">
              Exceptions apply only in cases of:
            </p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>
                <strong>Manufacturing defect</strong> — a flaw in our
                workmanship.
              </li>
              <li>
                <strong>Incorrect item delivered</strong> — different from what
                was approved in the design.
              </li>
            </ul>

            {/* 9. Warranty Claims */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              9. <em className="italic text-amber-700">Warranty Claims</em>
            </h2>
            <p>
              Every Sheesham Furns piece comes with a{" "}
              <strong>1-Year Craftsmanship Warranty</strong> covering:
            </p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Structural integrity (joints, frame, assembly).</li>
              <li>Manufacturing defects in materials or workmanship.</li>
            </ul>
            <p className="mt-3">
              To file a warranty claim, please visit our{" "}
              <Link
                href="/contact"
                className="text-amber-700 hover:underline font-semibold"
              >
                Contact Us
              </Link>{" "}
              page with your order details and photos.
            </p>

            {/* 10. Cancellation Policy */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              10.{" "}
              <em className="italic text-amber-700">Cancellation Policy</em>
            </h2>

            <p className="font-serif font-bold text-gray-900 text-lg">
              A. Ready-Made Items
            </p>
            <p>
              Can be cancelled within <strong>24 hours</strong> of order
              placement, provided the item has not been dispatched.
            </p>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              B. Custom Orders
            </p>
            <p>
              Cannot be cancelled once production has begun, as materials and
              labour have been committed. If you cancel before production
              begins (within 24 hours), your deposit will be refunded in full.
            </p>

            {/* 11. Contact Us */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              11. <em className="italic text-amber-700">Contact Us</em>
            </h2>
            <p>
              For any questions about our Returns & Refund Policy, or to
              initiate a return, please reach out to us.
            </p>

            <div className="mt-6 p-6 md:p-8 bg-gradient-to-br from-amber-50 to-stone-50 border border-amber-200 rounded-sm not-prose">
              <p className="text-xs text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
                Need Help?
              </p>
              <h3 className="text-2xl font-serif text-gray-900 mb-4">
                Return{" "}
                <em className="italic text-amber-700">Questions?</em>
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                For returns, refunds, or any concerns about your order, our
                team is here to help — 7 days a week.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-amber-700 hover:bg-amber-800 text-white font-semibold rounded-sm transition-colors uppercase tracking-[0.15em] text-xs"
                >
                  📩 Contact Us
                </Link>
                <a
                  href="https://wa.me/923700476836?text=Hi%20Sheesham%20Furns%2C%20I%20have%20a%20return%20question."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-amber-700 text-amber-700 hover:bg-amber-100 font-semibold rounded-sm transition-colors uppercase tracking-[0.15em] text-xs"
                >
                  💬 WhatsApp Us
                </a>
              </div>
            </div>

            {/* 12. Governing Law */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              12. <em className="italic text-amber-700">Governing Law</em>
            </h2>
            <p>
              This Returns & Refund Policy is governed by and construed in
              accordance with the laws of the Islamic Republic of Pakistan. Any
              disputes shall be subject to the exclusive jurisdiction of the
              courts of Rahim Yar Khan, Punjab.
            </p>

            {/* Footer Note */}
            <div className="mt-10 pt-6 border-t border-gray-200">
              <p className="text-xs text-gray-500 italic leading-relaxed">
                This policy is drafted to align with Pakistani legal standards
                and industry best practices. We reserve the right to update
                this policy at any time. Please review it periodically.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}