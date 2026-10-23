"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { adminLogout } from "@/lib/admin-auth";

const NAV_ITEMS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "📊" },
  { href: "/admin/orders", label: "Orders", icon: "📦" },
  { href: "/admin/custom-designs", label: "Custom Designs", icon: "🎨" },
  { href: "/admin/contact-messages", label: "Contact Messages", icon: "✉️" },
  { href: "/admin/bulk-enquiries", label: "Bulk Enquiries", icon: "🏢" },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await adminLogout();
    router.push("/admin/login");
  };

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen flex flex-col fixed left-0 top-0">
      {/* Logo */}
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-lg font-bold">SHEESHAM FURNS</h1>
        <p className="text-xs text-gray-400 mt-1">Admin Panel</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded transition-colors text-sm ${
                    isActive
                      ? "bg-amber-700 text-white"
                      : "text-gray-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-800 space-y-2">
        <Link
          href="/"
          className="block text-sm text-gray-300 hover:text-white px-4 py-2"
        >
          ← Back to Website
        </Link>
        <button
          onClick={handleLogout}
          className="w-full text-left text-sm text-red-400 hover:text-red-300 px-4 py-2"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}