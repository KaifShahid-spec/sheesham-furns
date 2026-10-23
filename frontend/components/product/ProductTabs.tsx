"use client";

import { useState } from "react";

interface ProductTabsProps {
  description: string;
  productName: string;
}

type TabType = "description" | "shipping";

export default function ProductTabs({
  description,
  productName,
}: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<TabType>("description");

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      {/* Tab Headers */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab("description")}
          className={`px-6 py-4 text-sm font-semibold transition-colors ${
            activeTab === "description"
              ? "text-amber-800 border-b-2 border-amber-700"
              : "text-gray-600 hover:text-amber-700"
          }`}
        >
          Description
        </button>
        <button
          onClick={() => setActiveTab("shipping")}
          className={`px-6 py-4 text-sm font-semibold transition-colors ${
            activeTab === "shipping"
              ? "text-amber-800 border-b-2 border-amber-700"
              : "text-gray-600 hover:text-amber-700"
          }`}
        >
          Shipping & Delivery
        </button>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === "description" && (
          <div className="prose max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
            {description || `${productName} — handcrafted from premium Sheesham wood.`}
          </div>
        )}

        {activeTab === "shipping" && (
          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Free Delivery
              </h3>
              <p className="text-sm">
                We offer free delivery in 8 major cities of Pakistan:
                Bahawalpur, Lahore, Multan, Faisalabad, Islamabad, Karachi,
                Rahim Yar Khan, and Sadiqabad.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Delivery Time
              </h3>
              <p className="text-sm">
                Standard delivery: 2-3 weeks (custom orders may take longer).
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Assembly & Setup
              </h3>
              <p className="text-sm">
                Free assembly and setup included. Our team will assemble the
                furniture at your home.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Payment Methods
              </h3>
              <p className="text-sm">
                Easypaisa, JazzCash, Meezan Bank, NayaPay. 50% advance, 50% on
                delivery.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}