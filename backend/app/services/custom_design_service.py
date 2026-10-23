"""
SHEESHAM FURNS - Custom Design Service
Business logic for custom design requests
"""
from typing import Optional, List
from app.db.supabase_client import supabase


class CustomDesignService:
    """Service for custom design requests"""

    @staticmethod
    def create_request(data: dict) -> Optional[dict]:
        """Create new custom design request"""
        try:
            response = supabase.table("custom_design_requests").insert(data).execute()
            if response.data and len(response.data) > 0:
                return response.data[0]
            return None
        except Exception as e:
            print(f"Error creating custom design request: {e}")
            return None

    @staticmethod
    def get_request_by_id(request_id: str) -> Optional[dict]:
        """Get custom design request by ID"""
        try:
            response = (
                supabase.table("custom_design_requests")
                .select("*")
                .eq("id", request_id)
                .execute()
            )
            if response.data and len(response.data) > 0:
                return response.data[0]
            return None
        except Exception as e:
            print(f"Error fetching custom design request: {e}")
            return None

    @staticmethod
    def get_all_requests(status: Optional[str] = None) -> List[dict]:
        """Get all requests (admin only - filtered by status if provided)"""
        try:
            query = supabase.table("custom_design_requests").select("*")
            
            if status:
                query = query.eq("status", status)
            
            query = query.order("created_at", desc=True)
            response = query.execute()
            
            return response.data or []
        except Exception as e:
            print(f"Error fetching custom design requests: {e}")
            return []


# Singleton
custom_design_service = CustomDesignService()