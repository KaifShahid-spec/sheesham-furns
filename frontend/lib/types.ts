// ============================================================
// SHEESHAM FURNS - TypeScript Types
// ============================================================

export interface Category {
  id: string;
  slug: string;
  name: string;
  description?: string;
  image_url?: string;
  price_min: number;
  price_max: number;
  display_order: number;
  is_active: boolean;
  meta_title?: string;
  meta_description?: string;
  og_image_url?: string;
  canonical_url?: string;
  keywords?: string[];
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  category_id: string;
  slug: string;
  name: string;
  short_description?: string;
  full_description?: string;
  tags?: string[];
  price_min: number;
  price_max: number;
  material?: string;
  dimensions?: string;
  finish?: string;
  images?: string[];
  is_featured: boolean;
  is_available: boolean;
  display_order: number;
  category_slug?: string;
  category_name?: string;
  meta_title?: string;
  meta_description?: string;
  og_image_url?: string;
  keywords?: string[];
  created_at: string;
  updated_at: string;
}

export interface CategoryListResponse {
  total: number;
  categories: Category[];
}

export interface ProductListResponse {
  total: number;
  page: number;
  page_size: number;
  products: Product[];
}

export interface CartItem {
  productId: string;
  productName: string;
  productSlug: string;
  categorySlug?: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

export interface PaymentMethod {
  id: string;
  slug: string;
  display_name: string;
  account_title: string;
  account_number: string;
  bank_name?: string;
  instructions?: string;
  icon_url?: string;
  display_order: number;
  is_active: boolean;
}