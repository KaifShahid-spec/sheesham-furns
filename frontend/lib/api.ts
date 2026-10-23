// ============================================================
// SHEESHAM FURNS - API Client
// ============================================================

import { API_URL } from "./constants";
import type {
  CategoryListResponse,
  Category,
  ProductListResponse,
  Product,
  PaymentMethod,
} from "./types";

class ApiClient {
  private baseUrl: string;

  constructor() {
    this.baseUrl = API_URL;
  }

  private async fetch<T>(path: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${this.baseUrl}${path}`, {
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers || {}),
      },
      ...options,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        error: response.statusText,
      }));
      throw new Error(error.error || "Request failed");
    }

    return response.json();
  }

  // === Categories ===
  async getCategories(): Promise<CategoryListResponse> {
    return this.fetch<CategoryListResponse>("/api/categories");
  }

  async getCategory(slug: string): Promise<Category> {
    return this.fetch<Category>(`/api/categories/${slug}`);
  }

  // === Products ===
  async getProducts(params?: {
    category?: string;
    featured?: boolean;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    page?: number;
    pageSize?: number;
    sortBy?: string;
  }): Promise<ProductListResponse> {
    const searchParams = new URLSearchParams();
    if (params?.category) searchParams.set("category", params.category);
    if (params?.featured) searchParams.set("featured", "true");
    if (params?.search) searchParams.set("search", params.search);
    if (params?.minPrice) searchParams.set("min_price", String(params.minPrice));
    if (params?.maxPrice) searchParams.set("max_price", String(params.maxPrice));
    if (params?.page) searchParams.set("page", String(params.page));
    if (params?.pageSize) searchParams.set("page_size", String(params.pageSize));
    if (params?.sortBy) searchParams.set("sort_by", params.sortBy);

    const query = searchParams.toString();
    return this.fetch<ProductListResponse>(
      `/api/products${query ? `?${query}` : ""}`
    );
  }

  async getProduct(slug: string): Promise<Product> {
    return this.fetch<Product>(`/api/products/${slug}`);
  }

  async getFeaturedProducts(limit = 8): Promise<Product[]> {
    return this.fetch<Product[]>(`/api/products/featured?limit=${limit}`);
  }

  // === Payment Methods ===
  async getPaymentMethods(): Promise<PaymentMethod[]> {
    return this.fetch<PaymentMethod[]>("/api/payment-methods");
  }

  // === Orders ===
  async createOrder(data: Record<string, unknown>): Promise<unknown> {
    return this.fetch("/api/orders", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  // === Custom Design ===
  async submitCustomDesign(data: Record<string, unknown>): Promise<unknown> {
    return this.fetch("/api/custom-designs", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  // === Contact ===
  async submitContact(data: Record<string, unknown>): Promise<unknown> {
    return this.fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async submitBulkEnquiry(data: Record<string, unknown>): Promise<unknown> {
    return this.fetch("/api/bulk-enquiry", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }
}

export const api = new ApiClient();