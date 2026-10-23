"use client";

import { usePathname } from "next/navigation";
import TopBar from "@/components/layout/TopBar";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import CartDrawer from "@/components/cart/CartDrawer";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <div className="bg-stone-100 min-h-screen">{children}</div>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      {/* 👇 Yahan Sticky Container lagaya hai */}
      <div className="sticky top-0 z-50 shadow-sm">
        <TopBar />
        <NavBar />
      </div>

      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingWhatsApp />
      <CartDrawer />
    </div>
  );
}