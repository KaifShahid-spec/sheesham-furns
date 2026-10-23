"use client";

import { useEffect, useState } from "react";
import { API_URL } from "@/lib/constants";
import { getAdminToken } from "@/lib/admin-auth";

interface Stats {
  total_orders: number;
  total_custom_designs: number;
  total_contact_messages: number;
  total_bulk_enquiries: number;
  total_products: number;
  total_categories: number;
  pending_orders: number;
  pending_custom_designs: number;
  total_revenue: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchStats() {
      try {
        const token = getAdminToken();
        const response = await fetch(`${API_URL}/api/admin/dashboard`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch stats");
        }

        const data = await response.json();
        setStats(data.stats);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Failed to load";
        setError(message);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="inline-block w-10 h-10 border-4 border-amber-700 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
        {error}
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Total Orders"
          value={stats?.total_orders || 0}
          subtitle={`${stats?.pending_orders || 0} pending`}
          color="amber"
        />
        <StatCard
          title="Custom Designs"
          value={stats?.total_custom_designs || 0}
          subtitle={`${stats?.pending_custom_designs || 0} pending`}
          color="blue"
        />
        <StatCard
          title="Revenue (verified)"
          value={`Rs ${(stats?.total_revenue || 0).toLocaleString()}`}
          subtitle="Verified payments"
          color="green"
        />
        <StatCard
          title="Products"
          value={stats?.total_products || 0}
          subtitle={`${stats?.total_categories || 0} categories`}
          color="purple"
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <StatCard
          title="Contact Messages"
          value={stats?.total_contact_messages || 0}
          color="gray"
        />
        <StatCard
          title="Bulk Enquiries"
          value={stats?.total_bulk_enquiries || 0}
          color="gray"
        />
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  color = "amber",
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  color?: string;
}) {
  const colorClasses = {
    amber: "text-amber-800",
    blue: "text-blue-700",
    green: "text-green-700",
    purple: "text-purple-700",
    gray: "text-gray-700",
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <p className="text-sm text-gray-500 mb-2">{title}</p>
      <p
        className={`text-2xl font-bold ${
          colorClasses[color as keyof typeof colorClasses] || "text-gray-800"
        }`}
      >
        {value}
      </p>
      {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
    </div>
  );
}