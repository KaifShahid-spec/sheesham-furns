"""
SHEESHAM FURNS - Payment Method Service
"""
from typing import List, Optional
from app.db.supabase_client import supabase


class PaymentService:
    """Service for payment methods"""

    @staticmethod
    def get_all_payment_methods() -> List[dict]:
        """Fetch all active payment methods"""
        try:
            response = (
                supabase.table("payment_methods")
                .select("*")
                .eq("is_active", True)
                .order("display_order", desc=False)
                .execute()
            )
            return response.data or []
        except Exception as e:
            print(f"Error fetching payment methods: {e}")
            return []

    @staticmethod
    def get_payment_method_by_slug(slug: str) -> Optional[dict]:
        """Fetch single payment method"""
        try:
            response = (
                supabase.table("payment_methods")
                .select("*")
                .eq("slug", slug)
                .eq("is_active", True)
                .execute()
            )
            if response.data and len(response.data) > 0:
                return response.data[0]
            return None
        except Exception as e:
            print(f"Error fetching payment method {slug}: {e}")
            return None


payment_service = PaymentService()