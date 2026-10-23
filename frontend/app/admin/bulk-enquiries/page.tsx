"use client";

import { useEffect, useState } from "react";
import { API_URL } from "@/lib/constants";
import { getAdminToken } from "@/lib/admin-auth";

interface BulkEnquiry {
  id: string;
  company_name?: string;
  contact_person: string;
  phone: string;
  email?: string;
  city: string;
  product_interests: string[];
  quantity_estimate?: string;
  message?: string;
  status: string;
  created_at: string;
}

export default function BulkEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<BulkEnquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEnquiries() {
      try {
        const token = getAdminToken();
        const response = await fetch(
          `${API_URL}/api/admin/bulk-enquiries`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const data = await response.json();
        setEnquiries(data.enquiries || []);
      } catch (error) {
        console.error("Failed to fetch enquiries:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchEnquiries();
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
        Bulk Enquiries ({enquiries.length})
      </h1>

      {enquiries.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <div className="text-5xl mb-4">🏢</div>
          <p className="text-gray-500">No bulk enquiries yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {enquiries.map((enq) => (
            <div key={enq.id} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex justify-between items-start mb-3">
                <div>
                  {enq.company_name && (
                    <h3 className="font-bold text-gray-800">
                      {enq.company_name}
                    </h3>
                  )}
                  <p className="text-sm text-gray-600">
                    {enq.contact_person} · {enq.phone}
                  </p>
                  {enq.email && (
                    <p className="text-sm text-gray-500">{enq.email}</p>
                  )}
                </div>
                <span className="text-xs text-gray-500">
                  {new Date(enq.created_at).toLocaleString("en-PK")}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                <p>
                  <span className="text-gray-500">City:</span>{" "}
                  <span className="font-medium">{enq.city}</span>
                </p>
                {enq.quantity_estimate && (
                  <p>
                    <span className="text-gray-500">Quantity:</span>{" "}
                    <span className="font-medium">{enq.quantity_estimate}</span>
                  </p>
                )}
              </div>

              {enq.product_interests && enq.product_interests.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {enq.product_interests.map((interest) => (
                    <span
                      key={interest}
                      className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded capitalize"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              )}

              {enq.message && (
                <p className="text-sm text-gray-600 whitespace-pre-line pt-3 border-t border-gray-100">
                  {enq.message}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}