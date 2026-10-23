"""
SHEESHAM FURNS - Products Router
API endpoints for product operations
"""
from typing import Optional
from fastapi import APIRouter, HTTPException, Query, status
from app.models.product import ProductListResponse, ProductResponse
from app.services.product_service import product_service

router = APIRouter(prefix="/api/products", tags=["Products"])


@router.get("", response_model=ProductListResponse)
async def list_products(
    category: Optional[str] = Query(None, description="Filter by category slug"),
    featured: bool = Query(False, description="Only featured products"),
    search: Optional[str] = Query(None, description="Search by name"),
    min_price: Optional[int] = Query(None, ge=0, description="Minimum price"),
    max_price: Optional[int] = Query(None, ge=0, description="Maximum price"),
    page: int = Query(1, ge=1, description="Page number"),
    page_size: int = Query(12, ge=1, le=48, description="Items per page"),
    sort_by: str = Query("display_order", description="Sort: display_order, price-low, price-high, newest"),
):
    """
    Get products with filters + pagination
    Example: /api/products?category=beds&page=1&page_size=12
    """
    result = product_service.get_products(
        category_slug=category,
        featured_only=featured,
        search=search,
        min_price=min_price,
        max_price=max_price,
        page=page,
        page_size=page_size,
        sort_by=sort_by,
    )
    return result


@router.get("/featured", response_model=list[ProductResponse])
async def featured_products(
    limit: int = Query(8, ge=1, le=24, description="Max featured products")
):
    """
    Get featured products for homepage
    Example: /api/products/featured?limit=8
    """
    return product_service.get_featured_products(limit=limit)


@router.get("/{slug}", response_model=ProductResponse)
async def get_product(slug: str):
    """
    Get single product by slug
    Example: /api/products/royal-king-bed
    """
    product = product_service.get_product_by_slug(slug)
    
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Product '{slug}' not found",
        )
    
    return product