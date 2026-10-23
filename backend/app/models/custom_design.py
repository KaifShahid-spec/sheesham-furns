"""
SHEESHAM FURNS - Custom Design Models
Pydantic schemas for custom design requests
"""
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, Field, field_validator
import re


class CustomDesignCreate(BaseModel):
    """Schema for creating a custom design request"""
    customer_name: str = Field(..., min_length=2, max_length=100)
    customer_phone: str = Field(..., min_length=10, max_length=20)
    customer_email: Optional[str] = None
    city: str = Field(..., min_length=2, max_length=50)
    category_slug: Optional[str] = None
    description: str = Field(..., min_length=20, max_length=2000)
    reference_images: List[str] = []
    budget_range: Optional[str] = None

    @field_validator("customer_phone")
    @classmethod
    def validate_phone(cls, v: str) -> str:
        """Validate Pakistani phone number"""
        # Remove spaces, dashes, parentheses
        cleaned = re.sub(r"[\s\-\(\)]", "", v)
        # Allow +92, 92, or 0 prefix
        if not re.match(r"^(\+92|92|0)?3\d{9}$", cleaned):
            raise ValueError("Invalid Pakistani phone number (e.g., 03001234567)")
        return cleaned


class CustomDesignResponse(BaseModel):
    """Response for custom design request"""
    id: str
    customer_name: str
    customer_phone: str
    customer_email: Optional[str] = None
    city: str
    category_slug: Optional[str] = None
    description: str
    reference_images: List[str] = []
    budget_range: Optional[str] = None
    status: str
    admin_quote: Optional[int] = None
    admin_notes: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class CustomDesignStatusResponse(BaseModel):
    """Public status response (limited info)"""
    id: str
    status: str
    created_at: datetime
    admin_quote: Optional[int] = None