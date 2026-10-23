"""
SHEESHAM FURNS - Review Models
"""
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field, field_validator


class ReviewCreate(BaseModel):
    """Schema for creating a review"""
    product_id: str
    customer_name: str = Field(..., min_length=2, max_length=100)
    customer_city: Optional[str] = Field(None, max_length=50)
    rating: int = Field(..., ge=1, le=5)
    comment: str = Field(..., min_length=10, max_length=1000)

    @field_validator("customer_name")
    @classmethod
    def validate_name(cls, v: str) -> str:
        return v.strip()


class ReviewResponse(BaseModel):
    """Review response"""
    id: str
    product_id: str
    customer_name: str
    customer_city: Optional[str] = None
    rating: int
    comment: str
    created_at: datetime

    class Config:
        from_attributes = True