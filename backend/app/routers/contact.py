"""
SHEESHAM FURNS - Contact + Bulk Enquiry Router
"""
from fastapi import APIRouter, HTTPException, status
from app.models.contact import (
    ContactCreate, ContactResponse,
    BulkEnquiryCreate, BulkEnquiryResponse,
)
from app.services.contact_service import contact_service

router = APIRouter(prefix="/api", tags=["Contact"])


@router.post("/contact", response_model=ContactResponse, status_code=status.HTTP_201_CREATED)
async def create_contact(data: ContactCreate):
    """
    Submit contact form
    Public endpoint — no auth required
    """
    result = contact_service.create_contact(data.model_dump())
    
    if not result:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to submit contact message",
        )
    
    return result


@router.post("/bulk-enquiry", response_model=BulkEnquiryResponse, status_code=status.HTTP_201_CREATED)
async def create_bulk_enquiry(data: BulkEnquiryCreate):
    """
    Submit bulk enquiry
    Public endpoint — no auth required
    """
    result = contact_service.create_bulk_enquiry(data.model_dump())
    
    if not result:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to submit bulk enquiry",
        )
    
    return result