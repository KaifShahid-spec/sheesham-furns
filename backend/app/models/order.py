"""
SHEESHAM FURNS - Order Models
"""
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, Field, field_validator
import re


class OrderItem(BaseModel):
    """Single order item"""
    product_id: Optional[str] = None
    product_name: str
    product_slug: Optional[str] = None
    quantity: int = Field(..., ge=1, le=100)
    price: int = Field(..., ge=0)  # Price per unit in PKR
    image_url: Optional[str] = None


class OrderCreate(BaseModel):
    """Schema for creating an order"""
    customer_name: str = Field(..., min_length=2, max_length=100)
    customer_phone: str = Field(..., min_length=10, max_length=20)
    customer_email: Optional[str] = None
    shipping_address: str = Field(..., min_length=10, max_length=500)
    city: str = Field(..., min_length=2, max_length=50)
    items: List[OrderItem] = Field(..., min_length=1)
    payment_method: str = Field(..., description="Payment method slug")
    payment_reference: Optional[str] = None
    notes: Optional[str] = None

    @field_validator("customer_phone")
    @classmethod
    def validate_phone(cls, v: str) -> str:
        cleaned = re.sub(r"[\s\-\(\)]", "", v)
        if not re.match(r"^(\+92|92|0)?3\d{9}$", cleaned):
            raise ValueError("Invalid Pakistani phone number (e.g., 03001234567)")
        return cleaned

    @field_validator("payment_method")
    @classmethod
    def validate_payment_method(cls, v: str) -> str:
        allowed = {"easypaisa", "jazzcash", "meezan", "nayapay", "mcb"}
        if v.lower() not in allowed:
            raise ValueError(f"Payment method must be one of: {', '.join(allowed)}")
        return v.lower()


class OrderResponse(BaseModel):
    """Order response"""
    id: str
    order_number: str
    customer_name: str
    customer_phone: str
    customer_email: Optional[str] = None
    shipping_address: str
    city: str
    items: List[dict]
    subtotal: int
    shipping_fee: int
    total_amount: int
    payment_method: str
    payment_status: str
    payment_reference: Optional[str] = None
    order_status: str
    notes: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class OrderStatusResponse(BaseModel):
    """Public order tracking response (limited info)"""
    id: str
    order_number: str
    customer_name: str
    city: str
    total_amount: int
    order_status: str
    payment_status: str
    created_at: datetime