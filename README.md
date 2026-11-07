<div align="center">
  <img src="https://cuuflutdgkchqtdmudls.supabase.co/storage/v1/object/public/sheesham-images/BGLOGO.png" alt="Sheesham Furns Logo" width="300"/>
  
  # SHEESHAM FURNS
  **"Where Timber Becomes Legacy"**

  A premium, full-stack e-commerce platform for handcrafted solid Sheesham wood furniture.
  
  [Live Website](https://sheesham-furns.vercel.app) • [API Docs](https://sheesham-furns-api.onrender.com/docs) • [Report Bug](https://github.com/KaifShahid-spec/sheesham-furns/issues)
</div>

---

## 📖 About The Project

**Sheesham Furns** is a bespoke furniture platform based in Rahim Yar Khan, Pakistan. Unlike traditional e-commerce stores, this platform operates on a **"Price on Request"** model. Customers can browse premium collections, add items to their Wishlist, and directly request personalized quotes via WhatsApp, keeping the experience exclusive and tailored to custom manufacturing.

### ✨ Key Features

- **🛋️ Premium Collections:** Categorized showcase of Beds, Sofas, Dining Tables, Almarih, Dressing Tables, and Doors.
- **💬 Wishlist & Quote System:** Instead of a traditional cart, users build a wishlist and request a combined quote directly on WhatsApp.
- **📱 Mobile-First Design:** Fully responsive, app-like experience on mobile devices.
- **🎨 Custom Design Service:** Customers can submit reference images and request bespoke furniture.
- **⚡ Fast & SEO Optimized:** Built with Next.js 15 App Router for server-side rendering and lightning-fast performance.
- **🛡️ Admin Panel:** Secure dashboard for managing products, categories, and inquiries.

---

## 🛠️ Tech Stack

This project is built as a **Monorepo**, containing both the Frontend and Backend in a single repository.

| Area | Technology |
| :--- | :--- |
| **Frontend** | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS |
| **Backend** | Python, FastAPI, Uvicorn, Pydantic |
| **Database** | Supabase (PostgreSQL) |
| **Storage** | Supabase Storage (for images) |
| **Deployment** | Vercel (Frontend), Render (Backend) |

---

## 📂 Project Structure

```text
sheesham-furns/
│
├── backend/                  # FastAPI Python Backend
│   ├── app/
│   │   ├── config.py         # Environment variables
│   │   ├── main.py           # FastAPI entry point
│   │   ├── middleware/       # CORS, Error handlers
│   │   ├── models/           # Pydantic & DB models
│   │   ├── routers/          # API endpoints (products, orders, etc.)
│   │   └── ...
│   ├── requirements.txt      # Python dependencies
│   └── .env.example          # Environment variables template
│
├── frontend/                 # Next.js Frontend
│   ├── app/                  # App Router (pages & layouts)
│   │   ├── (customer)/       # Public facing routes
│   │   ├── admin/            # Admin dashboard routes
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Homepage
│   ├── components/           # Reusable React components
│   │   ├── cart/             # Wishlist & Quote components
│   │   ├── home/             # Homepage sections
│   │   ├── layout/           # TopBar, NavBar, Footer
│   │   └── product/          # Product cards, galleries
│   ├── context/              # React Context (Cart/Wishlist state)
│   ├── lib/                  # API client, types, constants
│   ├── public/               # Static assets (Logo, icons)
│   └── ...
│
├── .gitignore                # Git ignore rules
└── README.md                 # You are here