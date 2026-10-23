"""
SHEESHAM FURNS - Payment Methods Router
"""
from fastapi import APIRouter
from typing import List
from app.models.payment import PaymentMethodResponse
from app.services.payment_service import payment_service

router = APIRouter(prefix="/api/payment-methods", tags=["Payment Methods"])


@router.get("", response_model=List[PaymentMethodResponse])
async def list_payment_methods():
    """
    Get all active payment methods
    Returns: Easypaisa, JazzCash, Meezan Bank, NayaPay
    """
    methods = payment_service.get_all_payment_methods()
    return methods