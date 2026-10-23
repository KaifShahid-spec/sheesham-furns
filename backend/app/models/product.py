"""
SHEESHAM FURNS - Product Models
Pydantic schemas for product data validation
"""
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, Field


class ProductBase(BaseModel):
    """Base product fields"""
    slug: str
    name: str
    short_description: Optional[str] = None
    full_description: Optional[str] = None
    tags: List[str] = []
    price_min: int = Field(..., ge=0)
    price_max: int = Field(..., ge=0)
    material: str = "Solid Sheesham Wood"
    dimensions: Optional[str] = None
    finish: Optional[str] = None
    images: List[str] = []
    is_featured: bool = False
    is_available: bool = True
    display_order: int = 0


class ProductResponse(ProductBase):
    """Product response"""
    id: str
    category_id: str
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None
    og_image_url: Optional[str] = None
    canonical_url: Optional[str] = None
    keywords: List[str] = []
    created_at: datetime
    updated_at: datetime
    
    # Optional category info (populated when joined)
    category_slug: Optional[str] = None
    category_name: Optional[str] = None

    class Config:
        from_attributes = True


class ProductListResponse(BaseModel):
    """List of products response"""
    total: int
    page: int
    page_size: int
    products: List[ProductResponse]