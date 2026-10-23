"""
SHEESHAM FURNS - Product Service
Business logic for product operations with filtering + pagination
"""
from typing import List, Optional, Dict, Any
from app.db.supabase_client import supabase


class ProductService:
    """Service class for product operations"""

    @staticmethod
    def get_products(
        category_slug: Optional[str] = None,
        featured_only: bool = False,
        search: Optional[str] = None,
        min_price: Optional[int] = None,
        max_price: Optional[int] = None,
        page: int = 1,
        page_size: int = 12,
        sort_by: str = "display_order",
    ) -> Dict[str, Any]:
        """
        Fetch products with filters + pagination
        Returns dict with total, page, page_size, products
        """
        try:
            query = supabase.table("products").select(
                "*, categories(slug, name)",
                count="exact"
            ).eq("is_available", True)

            # Filter by category
            if category_slug:
                # Get category id first
                cat = supabase.table("categories").select("id").eq("slug", category_slug).execute()
                if cat.data and len(cat.data) > 0:
                    query = query.eq("category_id", cat.data[0]["id"])
                else:
                    return {"total": 0, "page": page, "page_size": page_size, "products": []}

            # Featured only
            if featured_only:
                query = query.eq("is_featured", True)

            # Search by name (case-insensitive)
            if search:
                query = query.ilike("name", f"%{search}%")

            # Price range
            if min_price is not None:
                query = query.gte("price_max", min_price)
            if max_price is not None:
                query = query.lte("price_min", max_price)

            # Sorting
            if sort_by == "price-low":
                query = query.order("price_min", desc=False)
            elif sort_by == "price-high":
                query = query.order("price_max", desc=True)
            elif sort_by == "newest":
                query = query.order("created_at", desc=True)
            else:
                query = query.order("display_order", desc=False)

            # Pagination
            offset = (page - 1) * page_size
            query = query.range(offset, offset + page_size - 1)

            response = query.execute()

            # Flatten category info into product
            products = []
            for p in (response.data or []):
                cat_info = p.pop("categories", None) or {}
                p["category_slug"] = cat_info.get("slug")
                p["category_name"] = cat_info.get("name")
                products.append(p)

            return {
                "total": response.count or 0,
                "page": page,
                "page_size": page_size,
                "products": products,
            }
        except Exception as e:
            print(f"Error fetching products: {e}")
            return {"total": 0, "page": page, "page_size": page_size, "products": []}

    @staticmethod
    def get_product_by_slug(slug: str) -> Optional[dict]:
        """Fetch single product by slug with category info"""
        try:
            response = (
                supabase.table("products")
                .select("*, categories(slug, name)")
                .eq("slug", slug)
                .eq("is_available", True)
                .execute()
            )
            
            if response.data and len(response.data) > 0:
                p = response.data[0]
                cat_info = p.pop("categories", None) or {}
                p["category_slug"] = cat_info.get("slug")
                p["category_name"] = cat_info.get("name")
                return p
            return None
        except Exception as e:
            print(f"Error fetching product {slug}: {e}")
            return None

    @staticmethod
    def get_featured_products(limit: int = 8) -> List[dict]:
        """Fetch featured products for homepage"""
        try:
            response = (
                supabase.table("products")
                .select("*, categories(slug, name)")
                .eq("is_available", True)
                .eq("is_featured", True)
                .order("display_order", desc=False)
                .limit(limit)
                .execute()
            )
            
            products = []
            for p in (response.data or []):
                cat_info = p.pop("categories", None) or {}
                p["category_slug"] = cat_info.get("slug")
                p["category_name"] = cat_info.get("name")
                products.append(p)
            
            return products
        except Exception as e:
            print(f"Error fetching featured products: {e}")
            return []


# Singleton instance
product_service = ProductService()