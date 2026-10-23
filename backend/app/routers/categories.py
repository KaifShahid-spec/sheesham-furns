"""
SHEESHAM FURNS - Categories Router
API endpoints for category operations
"""
from fastapi import APIRouter, HTTPException, status
from app.models.category import CategoryListResponse, CategoryResponse
from app.services.category_service import category_service

router = APIRouter(prefix="/api/categories", tags=["Categories"])


@router.get("", response_model=CategoryListResponse)
async def list_categories():
    """
    Get all active categories
    Returns 6 categories: beds, sofas, dressing-tables, almarih, dining-tables, doors
    """
    categories = category_service.get_all_categories(active_only=True)
    
    return CategoryListResponse(
        total=len(categories),
        categories=categories,
    )


@router.get("/{slug}", response_model=CategoryResponse)
async def get_category(slug: str):
    """
    Get a single category by slug
    Example: /api/categories/beds
    """
    category = category_service.get_category_by_slug(slug)
    
    if not category:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Category '{slug}' not found",
        )
    
    return category