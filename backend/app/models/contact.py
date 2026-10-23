"""
SHEESHAM FURNS - Contact + Bulk Enquiry Models
"""
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, Field, field_validator, EmailStr
import re


def validate_pakistani_phone(v: str) -> str:
    """Validate Pakistani phone number"""
    cleaned = re.sub(r"[\s\-\(\)]", "", v)
    if not re.match(r"^(\+92|92|0)?3\d{9}$", cleaned):
        raise ValueError("Invalid Pakistani phone number (e.g., 03001234567)")
    return cleaned


class ContactCreate(BaseModel):
    """Contact form submission"""
    name: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., min_length=10, max_length=20)
    email: Optional[EmailStr] = None
    subject: Optional[str] = Field(None, max_length=200)
    message: str = Field(..., min_length=10, max_length=2000)

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, v: str) -> str:
        return validate_pakistani_phone(v)


class ContactResponse(BaseModel):
    """Contact submission response"""
    id: str
    name: str
    phone: str
    email: Optional[str] = None
    subject: Optional[str] = None
    message: str
    is_read: bool
    created_at: datetime

    class Config:
        from_attributes = True


class BulkEnquiryCreate(BaseModel):
    """Bulk enquiry form submission"""
    company_name: Optional[str] = Field(None, max_length=150)
    contact_person: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., min_length=10, max_length=20)
    email: Optional[EmailStr] = None
    city: str = Field(..., min_length=2, max_length=50)
    product_interests: List[str] = []
    quantity_estimate: Optional[str] = Field(None, max_length=100)
    message: Optional[str] = Field(None, max_length=2000)

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, v: str) -> str:
        return validate_pakistani_phone(v)


class BulkEnquiryResponse(BaseModel):
    """Bulk enquiry response"""
    id: str
    company_name: Optional[str] = None
    contact_person: str
    phone: str
    email: Optional[str] = None
    city: str
    product_interests: List[str] = []
    quantity_estimate: Optional[str] = None
    message: Optional[str] = None
    status: str
    created_at: datetime

    class Config:
        from_attributes = True