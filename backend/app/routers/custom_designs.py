"""
SHEESHAM FURNS - Custom Design Router
API endpoints for custom design requests
"""
from fastapi import APIRouter, HTTPException, status
from app.models.custom_design import (
    CustomDesignCreate,
    CustomDesignResponse,
    CustomDesignStatusResponse,
)
from app.services.custom_design_service import custom_design_service

router = APIRouter(prefix="/api/custom-designs", tags=["Custom Designs"])


@router.post("", response_model=CustomDesignResponse, status_code=status.HTTP_201_CREATED)
async def create_custom_design(data: CustomDesignCreate):
    """
    Submit a custom design request
    Customer provides description + optional reference images
    """
    request_data = data.model_dump()
    request_data["status"] = "pending"
    
    result = custom_design_service.create_request(request_data)
    
    if not result:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create custom design request",
        )
    
    return result


@router.get("/{request_id}/status", response_model=CustomDesignStatusResponse)
async def get_custom_design_status(request_id: str):
    """
    Check status of a custom design request (public)
    Customer can track their request with the ID
    """
    request = custom_design_service.get_request_by_id(request_id)
    
    if not request:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Custom design request not found",
        )
    
    return request