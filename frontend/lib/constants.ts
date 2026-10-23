// ============================================================
// SHEESHAM FURNS - Constants
// ============================================================

// API URL: Mobile aur Laptop dono pe kaam karega
const getBaseUrl = () => {
  if (typeof window !== "undefined") {
    // Agar browser mein hain aur URL localhost hai (Laptop)
    if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
      return "http://localhost:8000"; 
    }
    // Agar mobile ya kisi aur device se khol rahe hain, toh laptop ka IP use karo
    return `http://${window.location.hostname}:8000`;
  }
  // Server-side rendering (SSR) ke liye fallback
  return "http://localhost:8000"; 
};

export const API_URL = process.env.NEXT_PUBLIC_API_URL || getBaseUrl();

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
  { slug: "dressing-tables", name: "Dressing Tables", priceMin: 80000, priceMax: 180000 },
  { slug: "almarih", name: "Almarih", priceMin: 70000, priceMax: 170000 },
  { slug: "dining-tables", name: "Dining Tables", priceMin: 70000, priceMax: 150000 },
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
  { icon: "card", title: "Online Payment.", subtitle: "Multiple Payment Method" },
  { icon: "courier", title: "Fast Delivery.", subtitle: "You Stay at Home, We Delivery" },
];