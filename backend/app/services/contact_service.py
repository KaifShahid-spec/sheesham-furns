"""
SHEESHAM FURNS - Contact + Bulk Enquiry Service
"""
from typing import Optional
from app.db.supabase_client import supabase


class ContactService:
    """Service for contact forms and bulk enquiries"""

    # ============================================================
    # CONTACT
    # ============================================================
    @staticmethod
    def create_contact(data: dict) -> Optional[dict]:
        """Create contact message"""
        try:
            data["is_read"] = False
            response = supabase.table("contact_messages").insert(data).execute()
            if response.data and len(response.data) > 0:
                return response.data[0]
            return None
        except Exception as e:
            print(f"Error creating contact message: {e}")
            return None

    # ============================================================
    # BULK ENQUIRY
    # ============================================================
    @staticmethod
    def create_bulk_enquiry(data: dict) -> Optional[dict]:
        """Create bulk enquiry"""
        try:
            data["status"] = "pending"
            response = supabase.table("bulk_enquiries").insert(data).execute()
            if response.data and len(response.data) > 0:
                return response.data[0]
            return None
        except Exception as e:
            print(f"Error creating bulk enquiry: {e}")
            return None


contact_service = ContactService()