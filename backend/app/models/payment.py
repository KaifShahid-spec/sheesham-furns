"""
SHEESHAM FURNS - Payment Method Models
"""
from datetime import datetime
from typing import Optional
from pydantic import BaseModel


class PaymentMethodResponse(BaseModel):
    """Public payment method info"""
    id: str
    slug: str
    display_name: str
    account_title: str
    account_number: str
    bank_name: Optional[str] = None
    icon_url: Optional[str] = None
    instructions: Optional[str] = None
    display_order: int
    is_active: bool

    class Config:
        from_attributes = True