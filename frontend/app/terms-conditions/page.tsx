import Link from "next/link";

export const metadata = {
  title: "Terms & Conditions | Sheesham Furns",
  description:
    "Read the Terms & Conditions for purchasing Sheesham Furns handcrafted furniture. Orders, delivery, returns, warranty, and trade terms for customers across Pakistan.",
};

export default function TermsConditionsPage() {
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
            <span className="text-gray-800">Terms & Conditions</span>
          </nav>
          <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-4">
            Legal
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-gray-900 mb-4 leading-tight">
            Terms &{" "}
            <em className="italic text-amber-700">Conditions</em>
          </h1>
          <p className="text-gray-600 text-base md:text-lg max-w-3xl leading-relaxed">
            Please read these terms carefully before using our website or
            placing an order.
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
              Welcome to Sheesham Furns. These Terms & Conditions ("Terms")
              govern your use of our website and your purchase of any products
              or services from Sheesham Furns ("we," "us," or "our").
            </p>
            <p className="mt-3">
              By accessing our website, placing an order, or commissioning a
              custom piece, you agree to be bound by these Terms. If you do not
              agree, please do not use our website or services.
            </p>

            {/* 2. About Us */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              2. <em className="italic text-amber-700">About Us</em>
            </h2>
            <p>
              Sheesham Furns is a furniture manufacturer based in Feroza, Rahim
              Yar Khan, Punjab, Pakistan. We specialize in handcrafted, solid
              Sheesham wood furniture, including beds, sofas, dining tables,
              almarih, dressing tables, and doors — made to order and delivered
              across Pakistan.
            </p>

            {/* 3. Eligibility */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              3. <em className="italic text-amber-700">Eligibility</em>
            </h2>
            <p>By using this website, you confirm that:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>You are at least 18 years of age.</li>
              <li>
                You have the legal capacity to enter into a binding contract.
              </li>
              <li>
                Any information you provide to us is accurate, current, and
                complete.
              </li>
            </ul>

            {/* 4. Products & Craftsmanship */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              4.{" "}
              <em className="italic text-amber-700">
                Products & Craftsmanship
              </em>
            </h2>

            <p className="font-serif font-bold text-gray-900 text-lg">
              A. Material
            </p>
            <p>
              All our furniture is crafted from{" "}
              <strong>pure solid Sheesham wood</strong> unless otherwise
              specified in writing. Natural variations in grain, tone, and
              texture are inherent characteristics of solid wood and are not
              considered defects.
            </p>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              B. Handcrafted Nature
            </p>
            <p>
              Because every piece is handcrafted, minor variations in
              dimensions, finish, and detailing may occur. These are a mark of
              authenticity, not a fault.
            </p>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              C. Product Images
            </p>
            <p>
              We make every effort to display our products accurately. However,
              colors and finishes may appear slightly different depending on
              your screen, lighting, or device. Such variations do not
              constitute a defect.
            </p>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              D. Wood Seasoning
            </p>
            <p>
              All Sheesham wood is seasoned and treated to resist termites and
              moisture. Proper care (see Section 12) is required to maintain
              longevity.
            </p>

            {/* 5. Orders */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              5. <em className="italic text-amber-700">Orders</em>
            </h2>

            <p className="font-serif font-bold text-gray-900 text-lg">
              A. Order Confirmation
            </p>
            <p>
              An order is only confirmed once you receive written confirmation
              from us via WhatsApp, email, or our website.
            </p>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              B. Custom Orders
            </p>
            <p>For custom-designed pieces, production begins only after:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Design specifications are agreed upon in writing.</li>
              <li>A deposit (typically 50%) is received.</li>
              <li>Estimated delivery timeline is confirmed.</li>
            </ul>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              C. Order Modifications
            </p>
            <p>
              Requests to modify an order must be made within{" "}
              <strong>24 hours</strong> of placing it. After that, changes may
              not be possible, especially for custom pieces already in
              production.
            </p>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              D. Order Cancellation
            </p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>
                <strong>Ready-made items:</strong> Can be cancelled within 24
                hours of order placement.
              </li>
              <li>
                <strong>Custom orders:</strong> Cannot be cancelled once
                production has begun, as materials and labour have been
                committed.
              </li>
            </ul>

            {/* 6. Pricing & Payment */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              6.{" "}
              <em className="italic text-amber-700">Pricing & Payment</em>
            </h2>

            <p className="font-serif font-bold text-gray-900 text-lg">
              A. Pricing
            </p>
            <p>
              All prices are listed in{" "}
              <strong>Pakistani Rupees (PKR)</strong> and are subject to change
              without prior notice. The price confirmed at the time of order is
              the price you pay.
            </p>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              B. Payment Methods
            </p>
            <p>We accept:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Cash on Delivery (COD) — available in select cities.</li>
              <li>Bank Transfer (Meezan Bank).</li>
              <li>Online Payment (EasyPaisa, JazzCash, NayaPay).</li>
            </ul>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              C. Deposits
            </p>
            <p>
              Custom orders require a <strong>50% deposit</strong> before
              production begins. The remaining 50% is due before dispatch or on
              delivery, as agreed.
            </p>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              D. Taxes
            </p>
            <p>
              Prices are inclusive of applicable taxes unless stated otherwise.
            </p>

            {/* 7. Delivery */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              7. <em className="italic text-amber-700">Delivery</em>
            </h2>

            <p className="font-serif font-bold text-gray-900 text-lg">
              A. Delivery Areas
            </p>
            <p>
              We currently offer <strong>free delivery</strong> to the
              following cities:
            </p>
            <p className="mt-2">
              Bahawalpur, Lahore, Multan, Faisalabad, Islamabad, Karachi, Rahim
              Yar Khan, and Sadiqabad.
            </p>
            <p className="mt-3">
              Nationwide delivery is being rolled out — please contact us for
              your city.
            </p>

            {/* ✨ NEW HIGHLIGHTED SECTION: Free Shipping Threshold */}
            <p className="mt-6 font-serif font-bold text-gray-900 text-lg">
              B. Free Shipping Threshold
            </p>
            <div className="mt-4 p-6 md:p-8 bg-gradient-to-br from-amber-700 to-amber-800 rounded-sm shadow-[0_4px_16px_rgba(0,0,0,0.15)] not-prose">
              <div className="text-4xl mb-4">🚚</div>
              <p className="text-xs text-amber-200 uppercase tracking-[0.3em] font-bold mb-3">
                Free Shipping Across Pakistan
              </p>
              <h3 className="text-2xl md:text-3xl font-serif text-white mb-4 leading-tight">
                Orders Above Rs 500,000
                <br />
                <em className="italic text-amber-200">(5 Lakhs)</em>
              </h3>
              <div className="w-16 h-px bg-amber-200 mb-5"></div>
              <p className="text-amber-50 leading-relaxed">
                <strong className="text-white">
                  All orders above Rs 500,000 (5 Lakhs)
                </strong>{" "}
                qualify for{" "}
                <strong className="text-white">free shipping</strong> anywhere
                in Pakistan — including cities outside our standard delivery
                zone. No hidden charges. No extra fees.
              </p>
            </div>
            <p className="mt-4">
              For orders below Rs 500,000 outside our standard delivery zone,
              please contact us for a shipping quote.
            </p>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              C. Delivery Timeline
            </p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>
                <strong>Ready-made items:</strong> 3–7 business days.
              </li>
              <li>
                <strong>Custom orders:</strong> 2–4 weeks, depending on
                complexity and size.
              </li>
            </ul>
            <p className="mt-3">
              Timelines are estimates. Delays caused by weather, transport
              issues, or events beyond our control are not our responsibility,
              but we will keep you informed.
            </p>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              D. Delivery Inspection
            </p>
            <p>
              Please inspect your furniture at the time of delivery. Any
              visible damage must be reported to the delivery team immediately
              and confirmed via WhatsApp or email within{" "}
              <strong>24 hours</strong>.
            </p>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              E. Risk of Loss
            </p>
            <p>
              Risk of loss or damage passes to you upon delivery and acceptance
              of the item.
            </p>

            {/* 8. Returns & Refunds */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              8.{" "}
              <em className="italic text-amber-700">Returns & Refunds</em>
            </h2>

            <p className="font-serif font-bold text-gray-900 text-lg">
              A. Ready-Made Items
            </p>
            <p>
              If you are not satisfied, you may request a return within{" "}
              <strong>3 days</strong> of delivery, provided:
            </p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>The item is unused, undamaged, and in original condition.</li>
              <li>The original packaging is intact (where applicable).</li>
              <li>You have proof of purchase.</li>
            </ul>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              B. Custom Orders
            </p>
            <p>
              Custom-designed pieces are{" "}
              <strong>non-returnable and non-refundable</strong>, as they are
              made specifically for you. Exceptions apply only in cases of:
            </p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Manufacturing defect.</li>
              <li>Incorrect item delivered.</li>
            </ul>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              C. Damaged or Defective Items
            </p>
            <p>If your item arrives damaged or has a manufacturing defect:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>
                Notify us within <strong>48 hours</strong> of delivery with
                photos or video.
              </li>
              <li>We will repair, replace, or refund — at our discretion.</li>
            </ul>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              D. Refund Process
            </p>
            <p>
              Approved refunds are processed within{" "}
              <strong>7–14 business days</strong> via the original payment
              method.
            </p>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              E. Return Shipping
            </p>
            <p>
              For valid returns (damage or defect), we cover return shipping.
              For other approved returns, shipping costs are the customer's
              responsibility.
            </p>

            {/* 9. Warranty */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              9. <em className="italic text-amber-700">Warranty</em>
            </h2>
            <p>
              Every Sheesham Furns piece comes with a{" "}
              <strong>1-Year Craftsmanship Warranty</strong> covering:
            </p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Structural integrity (joints, frame, assembly).</li>
              <li>Manufacturing defects in materials or workmanship.</li>
            </ul>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              Not covered:
            </p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Normal wear and tear.</li>
              <li>Damage from misuse, accidents, or improper care.</li>
              <li>
                Damage from exposure to extreme moisture, heat, or direct
                sunlight.
              </li>
              <li>Modifications made by the customer or a third party.</li>
            </ul>
            <p className="mt-3">
              To claim warranty service, please reach out through our{" "}
              <Link
                href="/contact"
                className="text-amber-700 hover:underline font-semibold"
              >
                Contact Us
              </Link>{" "}
              page with your order details and photos.
            </p>

            {/* 10. Custom Design Terms */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              10.{" "}
              <em className="italic text-amber-700">Custom Design Terms</em>
            </h2>

            <p className="font-serif font-bold text-gray-900 text-lg">
              A. Design Approval
            </p>
            <p>
              You are responsible for approving final designs, dimensions, and
              finishes before production begins. Once approved, changes may not
              be possible.
            </p>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              B. Measurements
            </p>
            <p>
              If you provide measurements, please ensure they are accurate. We
              are not responsible for fit issues caused by incorrect
              measurements supplied by the customer.
            </p>

            <p className="mt-4 font-serif font-bold text-gray-900 text-lg">
              C. Intellectual Property
            </p>
            <p>
              Custom designs created by Sheesham Furns remain our intellectual
              property. We reserve the right to use photographs of completed
              pieces for portfolio, marketing, and social media purposes,
              unless you request otherwise in writing.
            </p>

            {/* 11. Trade & Bulk Orders */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              11.{" "}
              <em className="italic text-amber-700">Trade & Bulk Orders</em>
            </h2>
            <p>
              For interior designers, architects, and showrooms, separate trade
              terms may apply — including wholesale pricing, priority
              production, and dedicated account management. Please contact us
              through our{" "}
              <Link
                href="/contact"
                className="text-amber-700 hover:underline font-semibold"
              >
                Contact Us
              </Link>{" "}
              page for trade inquiries.
            </p>

            {/* 12. Furniture Care */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              12. <em className="italic text-amber-700">Furniture Care</em>
            </h2>
            <p>
              To maintain the beauty and longevity of your Sheesham furniture:
            </p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Dust regularly with a soft, dry cloth.</li>
              <li>Avoid direct sunlight and extreme humidity.</li>
              <li>Use coasters and placemats to prevent stains.</li>
              <li>Polish with a wood-safe product every 3–6 months.</li>
              <li>Do not use harsh chemicals or abrasive cleaners.</li>
            </ul>
            <p className="mt-3">
              Damage resulting from improper care is not covered by warranty.
            </p>

            {/* 13. Intellectual Property */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              13.{" "}
              <em className="italic text-amber-700">Intellectual Property</em>
            </h2>
            <p>
              All content on this website — including text, images, logos,
              product designs, and graphics — is the property of Sheesham Furns
              and is protected under applicable Pakistani copyright and
              intellectual property laws. You may not reproduce, distribute, or
              use our content without written permission.
            </p>

            {/* 14. Limitation of Liability */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              14.{" "}
              <em className="italic text-amber-700">
                Limitation of Liability
              </em>
            </h2>
            <p>
              To the maximum extent permitted by law, Sheesham Furns is not
              liable for:
            </p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Indirect, incidental, or consequential damages.</li>
              <li>Loss of profit, data, or business.</li>
              <li>Any damages exceeding the value of the product purchased.</li>
            </ul>
            <p className="mt-3">
              Our total liability for any claim is limited to the amount you
              paid for the product in question.
            </p>

            {/* 15. Force Majeure */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              15. <em className="italic text-amber-700">Force Majeure</em>
            </h2>
            <p>
              We are not liable for delays or failures caused by events beyond
              our reasonable control, including natural disasters, strikes,
              transport disruptions, government actions, or pandemics.
            </p>

            {/* 16. Governing Law */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              16. <em className="italic text-amber-700">Governing Law</em>
            </h2>
            <p>
              These Terms are governed by and construed in accordance with the
              laws of the Islamic Republic of Pakistan. Any disputes shall be
              subject to the exclusive jurisdiction of the courts of Rahim Yar
              Khan, Punjab.
            </p>

            {/* 17. Changes to These Terms */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              17.{" "}
              <em className="italic text-amber-700">
                Changes to These Terms
              </em>
            </h2>
            <p>
              We may update these Terms & Conditions from time to time. The
              "Last Updated" date at the top will reflect the most recent
              changes. Continued use of our website after changes means you
              accept the updated Terms.
            </p>

            {/* 18. Contact Us */}
            <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mt-10 mb-4">
              18. <em className="italic text-amber-700">Contact Us</em>
            </h2>
            <p>
              If you have any questions about these Terms & Conditions, or if
              you need clarification on any part of your order, please reach
              out through our Contact page.
            </p>
            <p className="mt-3">
              We typically respond within{" "}
              <strong>2 hours during business hours</strong> (8:00 AM – 10:00
              PM PKT, 7 days a week).
            </p>

            <div className="mt-6 p-6 bg-gradient-to-br from-amber-50 to-stone-50 border border-amber-200 rounded-sm not-prose">
              <p className="text-xs text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
                Need Help?
              </p>
              <p className="text-gray-700 mb-5 leading-relaxed">
                For any questions, clarification, or concerns about these Terms
                & Conditions, our team is here to help.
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