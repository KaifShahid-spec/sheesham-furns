// ============================================================
// SHEESHAM FURNS - Constants
// ============================================================

// API URL Resolution
// Priority:
// 1. NEXT_PUBLIC_API_URL env variable (set in Netlify dashboard for production)
// 2. Local development: auto-detect based on current hostname
// 3. Fallback: relative path (for proxy / same-origin setups)
const getBaseUrl = () => {
  // Production / deployed environment — env var takes priority
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL;
  }

  // Browser (client-side)
  if (typeof window !== "undefined") {
    const hostname = window.location.hostname;

    // Laptop / local dev
    if (hostname === "localhost" || hostname === "127.0.0.1") {
      return "http://localhost:8000";
    }

    // Mobile on same WiFi (e.g., 192.168.1.27:3000 → backend at 192.168.1.27:8000)
    // Only for local network testing
    if (
      hostname.startsWith("192.168.") ||
      hostname.startsWith("10.") ||
      hostname.startsWith("172.")
    ) {
      return `http://${hostname}:8000`;
    }
  }

  // Server-side rendering (SSR) fallback
  // In production, NEXT_PUBLIC_API_URL should always be set
  return "http://localhost:8000";
};

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || getBaseUrl();

export const SITE_NAME = "Sheesham Furns";
export const SITE_TAGLINE = "Premium Solid Sheesham Wood Furniture";
export const SITE_URL = "https://sheeshamfurns.com";

export const WHATSAPP_NUMBER = "+923700476836";
export const WHATSAPP_LINK = `https://wa.me/923700476836`;

export const CONTACT_EMAIL = "sheeshamfurns@gmail.com";

export const STORE_ADDRESS = "Feroza, Rahim Yar Khan, Punjab, Pakistan";

export const SHIPPING_CITIES = [
  "Bahawalpur",
  "Lahore",
  "Multan",
  "Faisalabad",
  "Islamabad",
  "Karachi",
  "Rahim Yar Khan",
  "Sadiqabad",
];

export const CATEGORIES = [
  { slug: "beds", name: "Beds", priceMin: 150000, priceMax: 350000 },
  { slug: "sofas", name: "Sofas", priceMin: 100000, priceMax: 300000 },
  {
    slug: "dressing-tables",
    name: "Dressing Tables",
    priceMin: 80000,
    priceMax: 180000,
  },
  { slug: "almarih", name: "Almarih", priceMin: 70000, priceMax: 170000 },
  {
    slug: "dining-tables",
    name: "Dining Tables",
    priceMin: 70000,
    priceMax: 150000,
  },
  { slug: "doors", name: "Doors", priceMin: 50000, priceMax: 150000 },
];

export const PAYMENT_METHODS = [
  { slug: "easypaisa", name: "Easypaisa" },
  { slug: "jazzcash", name: "JazzCash" },
  { slug: "meezan", name: "Meezan Bank" },
  { slug: "nayapay", name: "NayaPay" },
];

export const USEFUL_LINKS = [
  { label: "Bulk Enquiry", href: "/bulk-enquiry" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Returns & Refund Policy", href: "/returns-refund-policy" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
];

export const FOOTER_FEATURES = [
  { icon: "truck", title: "Free Shipping.", subtitle: "Delivery Free" },
  { icon: "headset", title: "24/7 Support.", subtitle: "Customer Support" },
  {
    icon: "card",
    title: "Online Payment.",
    subtitle: "Multiple Payment Method",
  },
  {
    icon: "courier",
    title: "Fast Delivery.",
    subtitle: "You Stay at Home, We Delivery",
  },
];