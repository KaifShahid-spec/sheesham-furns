"""
SHEESHAM FURNS - Blog Models
"""
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, Field


class BlogPostBase(BaseModel):
    slug: str
    title: str
    excerpt: Optional[str] = None
    content: str
    cover_image_url: Optional[str] = None
    author: str = "Sheesham Furns"
    category: Optional[str] = None
    tags: List[str] = []
    read_time_minutes: int = 5


class BlogPostCreate(BlogPostBase):
    """Admin create"""
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None
    og_image_url: Optional[str] = None
    canonical_url: Optional[str] = None
    keywords: List[str] = []
    is_published: bool = False


class BlogPostResponse(BlogPostBase):
    """Blog post response"""
    id: str
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None
    og_image_url: Optional[str] = None
    canonical_url: Optional[str] = None
    keywords: List[str] = []
    is_published: bool
    published_at: Optional[datetime] = None
    view_count: int = 0
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class BlogPostListItem(BaseModel):
    """Lightweight blog post for listing"""
    id: str
    slug: str
    title: str
    excerpt: Optional[str] = None
    cover_image_url: Optional[str] = None
    author: str
    category: Optional[str] = None
    tags: List[str] = []
    read_time_minutes: int
    published_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class BlogListResponse(BaseModel):
    """List of blog posts"""
    total: int
    page: int
    page_size: int
    posts: List[BlogPostListItem]