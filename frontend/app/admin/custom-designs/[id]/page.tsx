"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { API_URL } from "@/lib/constants";
import { getAdminToken } from "@/lib/admin-auth";

interface CustomDesignDetail {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  city: string;
  category_slug?: string;
  description: string;
  reference_images?: string[];
  budget_range?: string;
  status: string;
  admin_quote?: number;
  admin_notes?: string;
  created_at: string;
}

export default function CustomDesignDetailPage() {
  const params = useParams();
  const requestId = params.id as string;

  const [request, setRequest] = useState<CustomDesignDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [status, setStatus] = useState("");
  const [adminQuote, setAdminQuote] = useState<string>("");
  const [adminNotes, setAdminNotes] = useState("");

  useEffect(() => {
    async function fetchRequest() {
      try {
        const token = getAdminToken();
        const response = await fetch(
          `${API_URL}/api/admin/custom-designs`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const data = await response.json();
        const found = data.requests.find(
          (r: CustomDesignDetail) => r.id === requestId
        );
        if (found) {
          setRequest(found);
          setStatus(found.status);
          setAdminQuote(found.admin_quote?.toString() || "");
          setAdminNotes(found.admin_notes || "");
        }
      } catch (error) {
        console.error("Failed to fetch request:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchRequest();
  }, [requestId]);

  const handleUpdate = async () => {
    if (!request) return;
    setUpdating(true);
    try {
      const token = getAdminToken();
      const response = await fetch(
        `${API_URL}/api/admin/custom-designs/${requestId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status,
            admin_quote: adminQuote ? parseInt(adminQuote) : undefined,
            admin_notes: adminNotes || undefined,
          }),
        }
      );

      if (!response.ok) throw new Error("Update failed");
      alert("Request updated successfully");
    } catch (error) {
      console.error("Update error:", error);
      alert("Failed to update");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="inline-block w-10 h-10 border-4 border-amber-700 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!request) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-12 text-center">
        <p className="text-gray-500">Request not found</p>
        <Link
          href="/admin/custom-designs"
          className="text-amber-700 hover:underline mt-4 inline-block"
        >
          ← Back
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/admin/custom-designs"
          className="text-gray-500 hover:text-amber-700"
        >
          ←
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">
          Custom Design Request
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="font-bold text-gray-800 mb-4">Customer</h2>
            <div className="space-y-2 text-sm">
              <p><span className="text-gray-500">Name:</span> <span className="font-medium">{request.customer_name}</span></p>
              <p><span className="text-gray-500">Phone:</span> <span className="font-medium">{request.customer_phone}</span></p>
              {request.customer_email && (
                <p><span className="text-gray-500">Email:</span> <span className="font-medium">{request.customer_email}</span></p>
              )}
              <p><span className="text-gray-500">City:</span> <span className="font-medium">{request.city}</span></p>
              <p><span className="text-gray-500">Category:</span> <span className="font-medium">{request.category_slug || "Any"}</span></p>
              <p><span className="text-gray-500">Budget:</span> <span className="font-medium">{request.budget_range || "Not specified"}</span></p>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="font-bold text-gray-800 mb-3">Description</h2>
            <p className="text-sm text-gray-700 whitespace-pre-line">
              {request.description}
            </p>
          </div>

          {/* Reference Images */}
          {request.reference_images && request.reference_images.length > 0 && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="font-bold text-gray-800 mb-3">
                Reference Images ({request.reference_images.length})
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {request.reference_images.map((url, idx) => (
                  <a
                    key={idx}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="aspect-square bg-gray-100 rounded overflow-hidden relative hover:opacity-90"
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${url})` }}
                    />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="bg-white rounded-lg shadow-sm p-6 h-fit">
          <h2 className="font-bold text-gray-800 mb-4">Respond</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm bg-white"
              >
                <option value="pending">Pending</option>
                <option value="reviewing">Reviewing</option>
                <option value="quoted">Quoted</option>
                <option value="accepted">Accepted</option>
                <option value="rejected">Rejected</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Quote (Rs)
              </label>
              <input
                type="number"
                value={adminQuote}
                onChange={(e) => setAdminQuote(e.target.value)}
                placeholder="250000"
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                rows={4}
                placeholder="Internal notes..."
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
              />
            </div>

            <button
              onClick={handleUpdate}
              disabled={updating}
              className="w-full bg-amber-700 hover:bg-amber-800 disabled:bg-gray-400 text-white font-semibold py-2 rounded text-sm"
            >
              {updating ? "Saving..." : "Save Update"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}