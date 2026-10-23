"""
SHEESHAM FURNS - Review Router
Handles product reviews and brand reviews
"""
from fastapi import APIRouter, HTTPException, status
from typing import Optional
from pydantic import BaseModel, Field
from app.services.review_service import review_service

router = APIRouter(prefix="/api/reviews", tags=["Reviews"])


# ============================================================
# Request models
# ============================================================
class ProductReviewCreate(BaseModel):
    product_id: str
    customer_name: str = Field(..., min_length=2, max_length=100)
    customer_city: Optional[str] = Field(None, max_length=50)
    rating: int = Field(..., ge=1, le=5)
    comment: str = Field(..., min_length=10, max_length=1000)


class BrandReviewCreate(BaseModel):
    customer_name: str = Field(..., min_length=2, max_length=100)
    customer_city: Optional[str] = Field(None, max_length=50)
    rating: int = Field(..., ge=1, le=5)
    comment: str = Field(..., min_length=10, max_length=1000)


# ============================================================
# PRODUCT REVIEWS
# ============================================================
@router.get("/product/{product_id}")
async def get_product_reviews(product_id: str):
    """Get all reviews for a specific product"""
    reviews = review_service.get_product_reviews(product_id)
    stats = review_service.get_product_review_stats(product_id)
    return {"reviews": reviews, "stats": stats}


@router.post("", status_code=status.HTTP_201_CREATED)
async def create_product_review(data: ProductReviewCreate):
    """Submit a new product review"""
    result = review_service.create_product_review(data.model_dump())
    if not result:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to submit review",
        )
    return {
        "message": "Review submitted successfully.",
        "review": result,
    }


# ============================================================
# BRAND REVIEWS
# ============================================================
@router.get("/brand")
async def get_brand_reviews():
    """
    Get all brand reviews.
    Note: This also includes product reviews — so product reviews
    appear on the About page as well.
    """
    reviews = review_service.get_brand_reviews()
    stats = review_service.get_brand_review_stats()
    return {"reviews": reviews, "stats": stats}


@router.post("/brand", status_code=status.HTTP_201_CREATED)
async def create_brand_review(data: BrandReviewCreate):
    """Submit a new brand review (no specific product)"""
    result = review_service.create_brand_review(data.model_dump())
    if not result:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to submit review",
        )
    return {
        "message": "Review submitted successfully.",
        "review": result,
    }