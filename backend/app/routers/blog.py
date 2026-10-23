"""
SHEESHAM FURNS - Blog Router
"""
from typing import Optional
from fastapi import APIRouter, HTTPException, Query, status
from app.models.blog import BlogListResponse, BlogPostResponse
from app.services.blog_service import blog_service

router = APIRouter(prefix="/api/blog", tags=["Blog"])


@router.get("", response_model=BlogListResponse)
async def list_posts(
    category: Optional[str] = Query(None),
    tag: Optional[str] = Query(None),
    page: int = Query(1, ge=1),
    page_size: int = Query(9, ge=1, le=24),
):
    """
    Get all published blog posts
    Example: /api/blog?category=furniture-care&page=1
    """
    return blog_service.get_published_posts(
        category=category,
        tag=tag,
        page=page,
        page_size=page_size,
    )


@router.get("/featured")
async def featured_posts(limit: int = Query(3, ge=1, le=6)):
    """Get latest posts for homepage"""
    return blog_service.get_featured_posts(limit=limit)


@router.get("/{slug}", response_model=BlogPostResponse)
async def get_post(slug: str):
    """
    Get single blog post by slug
    Example: /api/blog/how-to-care-for-sheesham-furniture
    """
    post = blog_service.get_post_by_slug(slug, increment_view=True)
    
    if not post:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Blog post '{slug}' not found",
        )
    
    return post