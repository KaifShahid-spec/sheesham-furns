"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { api } from "@/lib/api";
import { SHIPPING_CITIES } from "@/lib/constants";
import type { PaymentMethod } from "@/lib/types";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    customer_name: "",
    customer_phone: "",
    customer_email: "",
    shipping_address: "",
    city: "Lahore",
    payment_method: "",
    payment_reference: "",
    notes: "",
  });

  useEffect(() => {
    async function fetchPayments() {
      try {
        const methods = await api.getPaymentMethods();
        setPaymentMethods(methods);
        if (methods.length > 0) {
          setFormData((prev) => ({
            ...prev,
            payment_method: methods[0].slug,
          }));
        }
      } catch (error) {
        console.error("Failed to load payment methods:", error);
      }
    }
    fetchPayments();
  }, []);

  useEffect(() => {
    if (items.length === 0) {
      router.push("/cart");
    }
  }, [items, router]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);
    setError(null);

    try {
      const orderItems = items.map((item) => ({
        product_id: item.productId,
        product_name: item.productName,
        product_slug: item.productSlug,
        quantity: item.quantity,
        price: item.price,
        image_url: item.imageUrl || null,
      }));

      const orderData = {
        ...formData,
        items: orderItems,
      };

      const response = (await api.createOrder(orderData)) as {
        order_number: string;
        id: string;
      };

      clearCart();
      router.push(
        `/checkout/success?order=${response.order_number}&id=${response.id}`
      );
    } catch (err: unknown) {
      console.error("Order error:", err);
      const errorMessage =
        err instanceof Error ? err.message : "Failed to place order";
      setError(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  const selectedPayment = paymentMethods.find(
    (m) => m.slug === formData.payment_method
  );

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="bg-stone-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <nav className="text-sm text-gray-500 mb-2">
            <Link href="/" className="hover:text-amber-700">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/cart" className="hover:text-amber-700">
              Cart
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-800">Checkout</span>
          </nav>
          <h1 className="text-2xl md:text-3xl font-bold text-amber-900">
            Checkout
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="font-bold text-gray-800 mb-4">
                  Contact Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="customer_name"
                    value={formData.customer_name}
                    onChange={handleChange}
                    required
                    placeholder="Full Name *"
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-amber-700"
                  />
                  <input
                    type="tel"
                    name="customer_phone"
                    value={formData.customer_phone}
                    onChange={handleChange}
                    required
                    placeholder="Phone (03001234567) *"
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-amber-700"
                  />
                  <input
                    type="email"
                    name="customer_email"
                    value={formData.customer_email}
                    onChange={handleChange}
                    placeholder="Email (optional)"
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-amber-700 md:col-span-2"
                  />
                </div>
              </div>

              {/* Shipping */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="font-bold text-gray-800 mb-4">
                  Shipping Address
                </h2>
                <div className="space-y-4">
                  <textarea
                    name="shipping_address"
                    value={formData.shipping_address}
                    onChange={handleChange}
                    required
                    rows={3}
                    placeholder="Complete address — house, street, area *"
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-amber-700"
                  />
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-amber-700 bg-white"
                  >
                    {SHIPPING_CITIES.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="font-bold text-gray-800 mb-4">
                  Payment Method
                </h2>
                <div className="space-y-2">
                  {paymentMethods.map((method) => (
                    <label
                      key={method.slug}
                      className={`flex items-start gap-3 p-3 border-2 rounded cursor-pointer transition-colors ${
                        formData.payment_method === method.slug
                          ? "border-amber-700 bg-amber-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment_method"
                        value={method.slug}
                        checked={formData.payment_method === method.slug}
                        onChange={handleChange}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800">
                          {method.display_name}
                        </p>
                        {method.bank_name && (
                          <p className="text-xs text-gray-500">
                            {method.bank_name}
                          </p>
                        )}
                      </div>
                    </label>
                  ))}
                </div>

                {/* Payment Details */}
                {selectedPayment && (
                  <div className="mt-4 bg-amber-50 border border-amber-200 rounded p-4">
                    <p className="text-sm font-semibold text-gray-800 mb-2">
                      Send payment to:
                    </p>
                    <div className="text-sm text-gray-700 space-y-1">
                      <p>
                        <span className="font-medium">Account Title:</span>{" "}
                        {selectedPayment.account_title}
                      </p>
                      <p>
                        <span className="font-medium">Account Number:</span>{" "}
                        {selectedPayment.account_number}
                      </p>
                      {selectedPayment.bank_name && (
                        <p>
                          <span className="font-medium">Bank:</span>{" "}
                          {selectedPayment.bank_name}
                        </p>
                      )}
                    </div>
                    {selectedPayment.instructions && (
                      <p className="text-xs text-gray-600 mt-3">
                        {selectedPayment.instructions}
                      </p>
                    )}

                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Transaction Reference / ID (after payment)
                      </label>
                      <input
                        type="text"
                        name="payment_reference"
                        value={formData.payment_reference}
                        onChange={handleChange}
                        placeholder="TXN123456789"
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-amber-700"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Notes */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="font-bold text-gray-800 mb-4">
                  Additional Notes
                </h2>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Any special instructions? (optional)"
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-amber-700"
                />
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white rounded-lg shadow-sm p-6 h-fit sticky top-4">
              <h2 className="font-bold text-gray-800 mb-4">Order Summary</h2>

              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex justify-between text-sm"
                  >
                    <span className="text-gray-700 line-clamp-1 flex-1">
                      {item.productName} × {item.quantity}
                    </span>
                    <span className="font-semibold ml-2">
                      Rs {(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">
                    Rs {totalPrice.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-green-600 font-semibold">Free</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-3">
                  <span>Total</span>
                  <span>Rs {totalPrice.toLocaleString()}</span>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded text-sm mt-4">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-amber-700 hover:bg-amber-800 disabled:bg-gray-400 text-white font-semibold py-3 rounded transition-colors mt-4"
              >
                {submitting ? "Placing Order..." : "Place Order"}
              </button>

              <p className="text-xs text-gray-500 text-center mt-3">
                By placing order you agree to our Terms & Conditions
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}