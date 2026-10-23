"""
SHEESHAM FURNS - Orders Router
"""
from fastapi import APIRouter, HTTPException, status
from app.models.order import OrderCreate, OrderResponse, OrderStatusResponse
from app.services.order_service import order_service

router = APIRouter(prefix="/api/orders", tags=["Orders"])


@router.post("", response_model=OrderResponse, status_code=status.HTTP_201_CREATED)
async def create_order(data: OrderCreate):
    """
    Create a new order
    Customer provides shipping + payment method
    """
    order_data = data.model_dump()
    
    result = order_service.create_order(order_data)
    
    if not result:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create order. Please check your data.",
        )
    
    return result


@router.get("/number/{order_number}", response_model=OrderStatusResponse)
async def get_order_by_number(order_number: str):
    """
    Track order by order number (public)
    Example: /api/orders/number/SF-2026-0001
    """
    order = order_service.get_order_by_number(order_number)
    
    if not order:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Order '{order_number}' not found",
        )
    
    return order


@router.get("/{order_id}", response_model=OrderStatusResponse)
async def get_order_by_id(order_id: str):
    """
    Track order by ID (public)
    """
    order = order_service.get_order_by_id(order_id)
    
    if not order:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Order not found",
        )
    
    return order