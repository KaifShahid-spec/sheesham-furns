"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { API_URL } from "@/lib/constants";
import { getAdminToken } from "@/lib/admin-auth";

interface OrderItem {
  product_name?: string;
  product_slug?: string;
  quantity?: number;
  price?: number;
  image_url?: string | null;
}

interface OrderDetail {
  id: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  shipping_address: string;
  city: string;
  items: OrderItem[] | string | null;
  subtotal: number;
  shipping_fee: number;
  total_amount: number;
  payment_method: string;
  payment_status: string;
  payment_reference?: string;
  order_status: string;
  notes?: string;
  created_at: string;
}

export default function OrderDetailPage() {
  const params = useParams();
  const orderId = params.id as string;

  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [status, setStatus] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchOrder() {
      try {
        const token = getAdminToken();
        const response = await fetch(`${API_URL}/api/orders/${orderId}`);

        if (!response.ok) {
          throw new Error("Order not found");
        }

        const data = await response.json();
        setOrder(data);
        setStatus(data.order_status || "confirmed");
        setPaymentStatus(data.payment_status || "pending");
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : "Failed to fetch order";
        setError(message);
      } finally {
        setLoading(false);
      }
    }
    fetchOrder();
  }, [orderId]);

  const handleUpdate = async () => {
    if (!order) return;
    setUpdating(true);
    try {
      const token = getAdminToken();
      const response = await fetch(`${API_URL}/api/admin/orders/${orderId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          order_status: status,
          payment_status: paymentStatus,
        }),
      });

      if (!response.ok) throw new Error("Update failed");
      alert("Order updated successfully");
      setOrder({
        ...order,
        order_status: status,
        payment_status: paymentStatus,
      });
    } catch (err) {
      console.error("Update error:", err);
      alert("Failed to update order");
    } finally {
      setUpdating(false);
    }
  };

  // Helper: Parse items safely
  const getItems = (items: OrderDetail["items"]): OrderItem[] => {
    if (!items) return [];
    if (Array.isArray(items)) return items;
    if (typeof items === "string") {
      try {
        const parsed = JSON.parse(items);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }
    return [];
  };

  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="inline-block w-10 h-10 border-4 border-amber-700 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-12 text-center">
        <div className="text-5xl mb-4">🔍</div>
        <p className="text-gray-600 mb-6">{error || "Order not found"}</p>
        <Link
          href="/admin/orders"
          className="inline-block px-6 py-2 bg-amber-700 text-white rounded hover:bg-amber-800"
        >
          ← Back to Orders
        </Link>
      </div>
    );
  }

  const orderItems = getItems(order.items);
  const subtotal = order.subtotal || 0;
  const totalAmount = order.total_amount || 0;

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/admin/orders"
          className="text-gray-500 hover:text-amber-700 text-xl"
        >
          ←
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Order {order.order_number}
          </h1>
          <p className="text-sm text-gray-500">
            {new Date(order.created_at).toLocaleString("en-PK")}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer Information */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="font-bold text-gray-800 mb-4">
              Customer Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500 mb-1">Name</p>
                <p className="font-medium text-gray-900">
                  {order.customer_name}
                </p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Phone</p>
                <a
                  href={`tel:${order.customer_phone}`}
                  className="font-medium text-amber-700 hover:underline"
                >
                  {order.customer_phone}
                </a>
              </div>
              {order.customer_email && (
                <div className="sm:col-span-2">
                  <p className="text-gray-500 mb-1">Email</p>
                  <a
                    href={`mailto:${order.customer_email}`}
                    className="font-medium text-amber-700 hover:underline"
                  >
                    {order.customer_email}
                  </a>
                </div>
              )}
              <div className="sm:col-span-2">
                <p className="text-gray-500 mb-1">Shipping Address</p>
                <p className="font-medium text-gray-900">
                  {order.shipping_address}
                </p>
                <p className="text-gray-600">{order.city}</p>
              </div>
            </div>
          </div>

          {/* Items */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="font-bold text-gray-800 mb-4">
              Items ({orderItems.length})
            </h2>

            {orderItems.length === 0 ? (
              <div className="text-center py-8 text-gray-500 text-sm">
                No items found in this order
              </div>
            ) : (
              <div className="space-y-3">
                {orderItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start justify-between gap-4 border-b border-gray-100 pb-3 last:border-0"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-800">
                        {item.product_name || "Unknown Product"}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Qty: {item.quantity || 1} × Rs{" "}
                        {(item.price || 0).toLocaleString()}
                      </p>
                    </div>
                    <p className="font-semibold text-gray-800 whitespace-nowrap">
                      Rs{" "}
                      {(
                        (item.price || 0) * (item.quantity || 1)
                      ).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Totals */}
            <div className="mt-6 pt-4 border-t border-gray-200 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium">
                  Rs {subtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between font-bold text-base pt-2 border-t border-gray-200">
                <span>Total</span>
                <span>Rs {totalAmount.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          {order.notes && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="font-bold text-gray-800 mb-3">
                Customer Notes
              </h2>
              <p className="text-sm text-gray-700 whitespace-pre-line">
                {order.notes}
              </p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Update Status */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="font-bold text-gray-800 mb-4">Update Status</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Order Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-amber-700 bg-white"
                >
                  <option value="confirmed">Confirmed</option>
                  <option value="crafting">Crafting</option>
                  <option value="ready">Ready</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Payment Status
                </label>
                <select
                  value={paymentStatus}
                  onChange={(e) => setPaymentStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-amber-700 bg-white"
                >
                  <option value="pending">Pending</option>
                  <option value="verified">Verified</option>
                  <option value="failed">Failed</option>
                  <option value="refunded">Refunded</option>
                </select>
              </div>

              <button
                onClick={handleUpdate}
                disabled={updating}
                className="w-full bg-amber-700 hover:bg-amber-800 disabled:bg-gray-400 text-white font-semibold py-2 rounded text-sm transition-colors"
              >
                {updating ? "Updating..." : "Update Order"}
              </button>
            </div>
          </div>

          {/* Payment Info */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="font-bold text-gray-800 mb-4">Payment</h2>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-500 mb-1">Method</p>
                <p className="font-medium capitalize">
                  {order.payment_method}
                </p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Status</p>
                <span
                  className={`inline-block text-xs px-2 py-1 rounded ${
                    order.payment_status === "verified"
                      ? "bg-green-100 text-green-800"
                      : order.payment_status === "pending"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {order.payment_status}
                </span>
              </div>
              {order.payment_reference && (
                <div>
                  <p className="text-gray-500 mb-1">Reference</p>
                  <p className="font-mono text-xs break-all">
                    {order.payment_reference}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}