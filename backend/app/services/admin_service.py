"""
SHEESHAM FURNS - Admin Service
Admin-only queries and stats
"""
from typing import List, Optional, Dict, Any
from app.db.supabase_client import supabase


class AdminService:
    """Admin-specific operations"""

    # ============================================================
    # DASHBOARD STATS
    # ============================================================
    @staticmethod
    def get_dashboard_stats() -> Dict[str, Any]:
        """Get dashboard stats — counts of all entities"""
        try:
            stats = {}
            
            # Count tables
            tables = {
                "orders": "orders",
                "custom_designs": "custom_design_requests",
                "contact_messages": "contact_messages",
                "bulk_enquiries": "bulk_enquiries",
                "products": "products",
                "categories": "categories",
            }
            
            for key, table in tables.items():
                try:
                    response = supabase.table(table).select("id", count="exact").execute()
                    stats[f"total_{key}"] = response.count or 0
                except Exception as e:
                    print(f"Error counting {table}: {e}")
                    stats[f"total_{key}"] = 0
            
            # Pending orders count
            try:
                response = (
                    supabase.table("orders")
                    .select("id", count="exact")
                    .eq("order_status", "confirmed")
                    .execute()
                )
                stats["pending_orders"] = response.count or 0
            except Exception:
                stats["pending_orders"] = 0
            
            # Pending custom designs
            try:
                response = (
                    supabase.table("custom_design_requests")
                    .select("id", count="exact")
                    .eq("status", "pending")
                    .execute()
                )
                stats["pending_custom_designs"] = response.count or 0
            except Exception:
                stats["pending_custom_designs"] = 0
            
            # Total revenue (verified payments only)
            try:
                response = (
                    supabase.table("orders")
                    .select("total_amount")
                    .eq("payment_status", "verified")
                    .execute()
                )
                revenue = sum(o.get("total_amount", 0) for o in (response.data or []))
                stats["total_revenue"] = revenue
            except Exception:
                stats["total_revenue"] = 0
            
            return stats
        except Exception as e:
            print(f"Error fetching dashboard stats: {e}")
            return {}

    # ============================================================
    # ORDERS
    # ============================================================
    @staticmethod
    def get_all_orders(
        status: Optional[str] = None,
        payment_status: Optional[str] = None,
        page: int = 1,
        page_size: int = 20,
    ) -> Dict[str, Any]:
        """Get all orders with filters"""
        try:
            query = supabase.table("orders").select("*", count="exact")
            
            if status:
                query = query.eq("order_status", status)
            if payment_status:
                query = query.eq("payment_status", payment_status)
            
            query = query.order("created_at", desc=True)
            offset = (page - 1) * page_size
            query = query.range(offset, offset + page_size - 1)
            
            response = query.execute()
            return {
                "total": response.count or 0,
                "page": page,
                "page_size": page_size,
                "orders": response.data or [],
            }
        except Exception as e:
            print(f"Error fetching orders: {e}")
            return {"total": 0, "page": page, "page_size": page_size, "orders": []}

    @staticmethod
    def update_order_status(
        order_id: str,
        order_status: Optional[str] = None,
        payment_status: Optional[str] = None,
        notes: Optional[str] = None,
    ) -> Optional[dict]:
        """Update order status"""
        try:
            update_data = {}
            if order_status:
                update_data["order_status"] = order_status
            if payment_status:
                update_data["payment_status"] = payment_status
            if notes is not None:
                update_data["notes"] = notes
            
            if not update_data:
                return None
            
            response = (
                supabase.table("orders")
                .update(update_data)
                .eq("id", order_id)
                .execute()
            )
            
            if response.data and len(response.data) > 0:
                return response.data[0]
            return None
        except Exception as e:
            print(f"Error updating order: {e}")
            return None

    # ============================================================
    # CUSTOM DESIGNS
    # ============================================================
    @staticmethod
    def get_all_custom_designs(
        status: Optional[str] = None,
        page: int = 1,
        page_size: int = 20,
    ) -> Dict[str, Any]:
        """Get all custom design requests"""
        try:
            query = supabase.table("custom_design_requests").select("*", count="exact")
            
            if status:
                query = query.eq("status", status)
            
            query = query.order("created_at", desc=True)
            offset = (page - 1) * page_size
            query = query.range(offset, offset + page_size - 1)
            
            response = query.execute()
            return {
                "total": response.count or 0,
                "page": page,
                "page_size": page_size,
                "requests": response.data or [],
            }
        except Exception as e:
            print(f"Error fetching custom designs: {e}")
            return {"total": 0, "page": page, "page_size": page_size, "requests": []}

    @staticmethod
    def update_custom_design(
        request_id: str,
        status: Optional[str] = None,
        admin_quote: Optional[int] = None,
        admin_notes: Optional[str] = None,
    ) -> Optional[dict]:
        """Update custom design with quote/status"""
        try:
            update_data = {}
            if status:
                update_data["status"] = status
            if admin_quote is not None:
                update_data["admin_quote"] = admin_quote
            if admin_notes is not None:
                update_data["admin_notes"] = admin_notes
            
            if not update_data:
                return None
            
            response = (
                supabase.table("custom_design_requests")
                .update(update_data)
                .eq("id", request_id)
                .execute()
            )
            
            if response.data and len(response.data) > 0:
                return response.data[0]
            return None
        except Exception as e:
            print(f"Error updating custom design: {e}")
            return None

    # ============================================================
    # CONTACT + BULK
    # ============================================================
    @staticmethod
    def get_contact_messages(page: int = 1, page_size: int = 20) -> Dict[str, Any]:
        """Get all contact messages"""
        try:
            offset = (page - 1) * page_size
            response = (
                supabase.table("contact_messages")
                .select("*", count="exact")
                .order("created_at", desc=True)
                .range(offset, offset + page_size - 1)
                .execute()
            )
            return {
                "total": response.count or 0,
                "page": page,
                "page_size": page_size,
                "messages": response.data or [],
            }
        except Exception as e:
            print(f"Error fetching contact messages: {e}")
            return {"total": 0, "page": page, "page_size": page_size, "messages": []}

    @staticmethod
    def get_bulk_enquiries(page: int = 1, page_size: int = 20) -> Dict[str, Any]:
        """Get all bulk enquiries"""
        try:
            offset = (page - 1) * page_size
            response = (
                supabase.table("bulk_enquiries")
                .select("*", count="exact")
                .order("created_at", desc=True)
                .range(offset, offset + page_size - 1)
                .execute()
            )
            return {
                "total": response.count or 0,
                "page": page,
                "page_size": page_size,
                "enquiries": response.data or [],
            }
        except Exception as e:
            print(f"Error fetching bulk enquiries: {e}")
            return {"total": 0, "page": page, "page_size": page_size, "enquiries": []}


admin_service = AdminService()