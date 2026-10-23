"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { API_URL } from "@/lib/constants";
import { getAdminToken } from "@/lib/admin-auth";

interface CustomDesign {
  id: string;
  customer_name: string;
  customer_phone: string;
  city: string;
  category_slug?: string;
  description: string;
  budget_range?: string;
  status: string;
  admin_quote?: number;
  created_at: string;
}

export default function AdminCustomDesignsPage() {
  const [requests, setRequests] = useState<CustomDesign[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    async function fetchRequests() {
      try {
        const token = getAdminToken();
        const response = await fetch(
          `${API_URL}/api/admin/custom-designs`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const data = await response.json();
        setRequests(data.requests || []);
        setTotal(data.total || 0);
      } catch (error) {
        console.error("Failed to fetch custom designs:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchRequests();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="inline-block w-10 h-10 border-4 border-amber-700 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        Custom Design Requests ({total})
      </h1>

      {requests.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <div className="text-5xl mb-4">🎨</div>
          <p className="text-gray-500">No custom design requests yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {requests.map((req) => (
            <Link
              key={req.id}
              href={`/admin/custom-designs/${req.id}`}
              className="block bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-gray-800">
                    {req.customer_name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {req.customer_phone} · {req.city}
                  </p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    req.status === "pending"
                      ? "bg-yellow-100 text-yellow-800"
                      : req.status === "quoted"
                      ? "bg-blue-100 text-blue-800"
                      : req.status === "accepted"
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {req.status}
                </span>
              </div>
              <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                {req.description}
              </p>
              <div className="flex justify-between text-xs text-gray-500">
                <span>{req.category_slug || "Any category"}</span>
                <span>{new Date(req.created_at).toLocaleDateString()}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}