import Link from "next/link";

export default function CustomDesignSuccessPage() {
  return (
    <div className="bg-stone-50 min-h-screen flex items-center justify-center py-12 px-4">
      <div className="max-w-lg w-full bg-white rounded-lg shadow-sm p-8 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-10 h-10 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
          Thank You!
        </h1>
        <p className="text-gray-600 mb-6">
          Your custom design request has been submitted successfully. Our team
          will review it and contact you within 24-48 hours with a detailed
          quote.
        </p>

        <div className="bg-stone-50 rounded-lg p-4 mb-6 text-left">
          <p className="text-sm text-gray-700 mb-2 font-semibold">
            What happens next:
          </p>
          <ol className="text-sm text-gray-600 space-y-2 list-decimal list-inside">
            <li>We review your design and requirements</li>
            <li>We calculate material and labor cost</li>
            <li>We send you a quote via WhatsApp/Email</li>
            <li>You confirm — we start crafting</li>
          </ol>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="px-6 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/shop"
            className="px-6 py-2 border border-amber-700 text-amber-700 hover:bg-amber-50 rounded transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}