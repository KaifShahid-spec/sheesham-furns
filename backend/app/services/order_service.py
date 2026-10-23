"""
SHEESHAM FURNS - Order Service
Handles order creation + order number generation
"""
from datetime import datetime
from typing import Optional, Dict, Any
from app.db.supabase_client import supabase
from app.services.payment_service import payment_service


class OrderService:
    """Service for order operations"""

    @staticmethod
    def generate_order_number() -> str:
        """Generate order number: SF-YYYY-XXXX"""
        year = datetime.now().year
        # Get count of orders this year
        try:
            response = (
                supabase.table("orders")
                .select("id", count="exact")
                .like("order_number", f"SF-{year}-%")
                .execute()
            )
            count = (response.count or 0) + 1
        except Exception:
            count = 1
        return f"SF-{year}-{count:04d}"

    @staticmethod
    def create_order(order_data: dict) -> Optional[dict]:
        """Create a new order"""
        try:
            # Validate payment method exists
            payment = payment_service.get_payment_method_by_slug(order_data["payment_method"])
            if not payment:
                raise ValueError(f"Invalid payment method: {order_data['payment_method']}")
            
            # Calculate totals
            items = order_data.get("items", [])
            subtotal = sum(item["price"] * item["quantity"] for item in items)
            shipping_fee = 0  # Free shipping
            total_amount = subtotal + shipping_fee
            
            # Generate order number
            order_number = OrderService.generate_order_number()
            
            # Prepare order data
            order_data["order_number"] = order_number
            order_data["subtotal"] = subtotal
            order_data["shipping_fee"] = shipping_fee
            order_data["total_amount"] = total_amount
            order_data["payment_status"] = "pending"
            order_data["order_status"] = "confirmed"
            
            # Insert
            response = supabase.table("orders").insert(order_data).execute()
            
            if response.data and len(response.data) > 0:
                return response.data[0]
            return None
        except Exception as e:
            print(f"Error creating order: {e}")
            return None

    @staticmethod
    def get_order_by_id(order_id: str) -> Optional[dict]:
        """Fetch order by ID"""
        try:
            response = (
                supabase.table("orders")
                .select("*")
                .eq("id", order_id)
                .execute()
            )
            if response.data and len(response.data) > 0:
                return response.data[0]
            return None
        except Exception as e:
            print(f"Error fetching order {order_id}: {e}")
            return None

    @staticmethod
    def get_order_by_number(order_number: str) -> Optional[dict]:
        """Fetch order by order number"""
        try:
            response = (
                supabase.table("orders")
                .select("*")
                .eq("order_number", order_number)
                .execute()
            )
            if response.data and len(response.data) > 0:
                return response.data[0]
            return None
        except Exception as e:
            print(f"Error fetching order {order_number}: {e}")
            return None


order_service = OrderService()