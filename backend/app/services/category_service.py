"""
SHEESHAM FURNS - Category Service
Business logic for category operations
"""
from typing import List, Optional
from app.db.supabase_client import supabase


class CategoryService:
    """Service class for category operations"""

    @staticmethod
    def get_all_categories(active_only: bool = True) -> List[dict]:
        """Fetch all categories from Supabase"""
        try:
            query = supabase.table("categories").select("*")
            
            if active_only:
                query = query.eq("is_active", True)
            
            query = query.order("display_order", desc=False)
            response = query.execute()
            
            return response.data or []
        except Exception as e:
            print(f"Error fetching categories: {e}")
            return []

    @staticmethod
    def get_category_by_slug(slug: str) -> Optional[dict]:
        """Fetch single category by slug"""
        try:
            response = (
                supabase.table("categories")
                .select("*")
                .eq("slug", slug)
                .eq("is_active", True)
                .execute()
            )
            
            if response.data and len(response.data) > 0:
                return response.data[0]
            return None
        except Exception as e:
            print(f"Error fetching category {slug}: {e}")
            return None

    @staticmethod
    def get_category_count() -> int:
        """Get total count of active categories"""
        try:
            response = (
                supabase.table("categories")
                .select("id", count="exact")
                .eq("is_active", True)
                .execute()
            )
            return response.count or 0
        except Exception as e:
            print(f"Error counting categories: {e}")
            return 0


# Singleton instance
category_service = CategoryService()