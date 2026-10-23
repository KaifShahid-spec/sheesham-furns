"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order");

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
          Order Placed!
        </h1>

        {orderNumber && (
          <div className="bg-amber-50 border border-amber-200 rounded p-3 mb-4">
            <p className="text-sm text-gray-600 mb-1">Order Number</p>
            <p className="text-lg font-bold text-amber-800">{orderNumber}</p>
          </div>
        )}

        <p className="text-gray-600 mb-6">
          Thank you! We've received your order. Our team will verify your
          payment and contact you within 24 hours.
        </p>

        <div className="bg-stone-50 rounded-lg p-4 mb-6 text-left">
          <p className="text-sm text-gray-700 mb-2 font-semibold">
            What happens next:
          </p>
          <ol className="text-sm text-gray-600 space-y-2 list-decimal list-inside">
            <li>We verify your payment (24 hours)</li>
            <li>We confirm your order via WhatsApp</li>
            <li>We start crafting your furniture</li>
            <li>We deliver and assemble at your home</li>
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

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-stone-50 min-h-screen flex items-center justify-center">
          <div className="inline-block w-10 h-10 border-4 border-amber-700 border-t-transparent rounded-full animate-spin"></div>
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}