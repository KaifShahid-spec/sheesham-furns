"""
SHEESHAM FURNS - Admin Router
Admin-only endpoints (requires Bearer token)
"""
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel
from app.dependencies import get_current_admin
from app.services.admin_service import admin_service

router = APIRouter(prefix="/api/admin", tags=["Admin"])


# ============================================================
# Request models
# ============================================================
class OrderStatusUpdate(BaseModel):
    order_status: Optional[str] = None
    payment_status: Optional[str] = None
    notes: Optional[str] = None


class CustomDesignUpdate(BaseModel):
    status: Optional[str] = None
    admin_quote: Optional[int] = None
    admin_notes: Optional[str] = None


# ============================================================
# ME
# ============================================================
@router.get("/me")
async def get_me(admin: dict = Depends(get_current_admin)):
    """Get current admin info"""
    return admin


# ============================================================
# DASHBOARD
# ============================================================
@router.get("/dashboard")
async def dashboard(admin: dict = Depends(get_current_admin)):
    """Get dashboard stats"""
    stats = admin_service.get_dashboard_stats()
    return {"admin": admin["email"], "stats": stats}


# ============================================================
# ORDERS
# ============================================================
@router.get("/orders")
async def list_orders(
    status_filter: Optional[str] = Query(None, alias="status"),
    payment_status: Optional[str] = None,
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    admin: dict = Depends(get_current_admin),
):
    """Get all orders"""
    return admin_service.get_all_orders(
        status=status_filter,
        payment_status=payment_status,
        page=page,
        page_size=page_size,
    )


@router.put("/orders/{order_id}")
async def update_order(
    order_id: str,
    data: OrderStatusUpdate,
    admin: dict = Depends(get_current_admin),
):
    """Update order status"""
    result = admin_service.update_order_status(
        order_id=order_id,
        order_status=data.order_status,
        payment_status=data.payment_status,
        notes=data.notes,
    )
    
    if not result:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Order not found or no changes",
        )
    return result


# ============================================================
# CUSTOM DESIGNS
# ============================================================
@router.get("/custom-designs")
async def list_custom_designs(
    status_filter: Optional[str] = Query(None, alias="status"),
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    admin: dict = Depends(get_current_admin),
):
    """Get all custom design requests"""
    return admin_service.get_all_custom_designs(
        status=status_filter,
        page=page,
        page_size=page_size,
    )


@router.put("/custom-designs/{request_id}")
async def update_custom_design(
    request_id: str,
    data: CustomDesignUpdate,
    admin: dict = Depends(get_current_admin),
):
    """Update custom design with quote/status"""
    result = admin_service.update_custom_design(
        request_id=request_id,
        status=data.status,
        admin_quote=data.admin_quote,
        admin_notes=data.admin_notes,
    )
    
    if not result:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Custom design request not found",
        )
    return result


# ============================================================
# CONTACT + BULK
# ============================================================
@router.get("/contact-messages")
async def list_contact_messages(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    admin: dict = Depends(get_current_admin),
):
    """Get all contact messages"""
    return admin_service.get_contact_messages(page=page, page_size=page_size)


@router.get("/bulk-enquiries")
async def list_bulk_enquiries(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    admin: dict = Depends(get_current_admin),
):
    """Get all bulk enquiries"""
    return admin_service.get_bulk_enquiries(page=page, page_size=page_size)