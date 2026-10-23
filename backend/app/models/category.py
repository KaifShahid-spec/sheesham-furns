"""
SHEESHAM FURNS - Category Models
Pydantic schemas for category data validation
"""
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, Field


class CategoryBase(BaseModel):
    """Base category fields"""
    slug: str = Field(..., description="URL-friendly unique identifier")
    name: str = Field(..., description="Display name")
    description: Optional[str] = None
    image_url: Optional[str] = None
    price_min: int = Field(..., ge=0, description="Minimum price in PKR")
    price_max: int = Field(..., ge=0, description="Maximum price in PKR")
    display_order: int = 0
    is_active: bool = True


class CategoryResponse(CategoryBase):
    """Category response with all fields"""
    id: str
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None
    og_image_url: Optional[str] = None
    canonical_url: Optional[str] = None
    keywords: List[str] = []
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class CategoryListResponse(BaseModel):
    """List of categories response"""
    total: int
    categories: List[CategoryResponse]