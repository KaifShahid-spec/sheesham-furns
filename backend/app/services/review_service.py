"""
SHEESHAM FURNS - Review Service
Handles both product-specific and brand-wide reviews
"""
from typing import List, Dict, Any, Optional
from app.db.supabase_client import supabase


class ReviewService:
    """Service for product reviews and brand reviews"""

    # ============================================================
    # PRODUCT REVIEWS
    # ============================================================
    @staticmethod
    def get_product_reviews(product_id: str) -> List[dict]:
        """Get all reviews for a specific product"""
        try:
            response = (
                supabase.table("reviews")
                .select("*")
                .eq("product_id", product_id)
                .eq("review_type", "product")
                .order("created_at", desc=True)
                .execute()
            )
            return response.data or []
        except Exception as e:
            print(f"Error fetching product reviews: {e}")
            return []

    @staticmethod
    def get_product_review_stats(product_id: str) -> Dict[str, Any]:
        """Get rating stats for a product"""
        try:
            response = (
                supabase.table("reviews")
                .select("rating")
                .eq("product_id", product_id)
                .eq("review_type", "product")
                .execute()
            )
            ratings = [r["rating"] for r in (response.data or [])]

            if not ratings:
                return {"total": 0, "average": 0, "breakdown": {}}

            breakdown = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0}
            for r in ratings:
                breakdown[r] += 1

            return {
                "total": len(ratings),
                "average": round(sum(ratings) / len(ratings), 1),
                "breakdown": breakdown,
            }
        except Exception as e:
            print(f"Error fetching product stats: {e}")
            return {"total": 0, "average": 0, "breakdown": {}}

    @staticmethod
    def create_product_review(data: dict) -> Optional[dict]:
        """Create a new product review"""
        try:
            data["is_approved"] = True
            data["review_type"] = "product"
            response = supabase.table("reviews").insert(data).execute()
            if response.data and len(response.data) > 0:
                return response.data[0]
            return None
        except Exception as e:
            print(f"Error creating product review: {e}")
            return None

    # ============================================================
    # BRAND REVIEWS
    # ============================================================
    @staticmethod
    def get_brand_reviews() -> List[dict]:
        """
        Get all reviews for the brand.
        Includes:
        - Brand-specific reviews (review_type='brand')
        - Product reviews (review_type='product') — so product reviews also appear on About page
        """
        try:
            response = (
                supabase.table("reviews")
                .select("*")
                .order("created_at", desc=True)
                .limit(50)
                .execute()
            )
            return response.data or []
        except Exception as e:
            print(f"Error fetching brand reviews: {e}")
            return []

    @staticmethod
    def get_brand_review_stats() -> Dict[str, Any]:
        """Get rating stats for the brand"""
        try:
            response = (
                supabase.table("reviews")
                .select("rating")
                .execute()
            )
            ratings = [r["rating"] for r in (response.data or [])]

            if not ratings:
                return {"total": 0, "average": 0, "breakdown": {}}

            breakdown = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0}
            for r in ratings:
                breakdown[r] += 1

            return {
                "total": len(ratings),
                "average": round(sum(ratings) / len(ratings), 1),
                "breakdown": breakdown,
            }
        except Exception as e:
            print(f"Error fetching brand stats: {e}")
            return {"total": 0, "average": 0, "breakdown": {}}

    @staticmethod
    def create_brand_review(data: dict) -> Optional[dict]:
        """Create a new brand review (no product_id)"""
        try:
            data["is_approved"] = True
            data["review_type"] = "brand"
            data["product_id"] = None  # Brand reviews have no product
            response = supabase.table("reviews").insert(data).execute()
            if response.data and len(response.data) > 0:
                return response.data[0]
            return None
        except Exception as e:
            print(f"Error creating brand review: {e}")
            return None


review_service = ReviewService()