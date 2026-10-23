"""
SHEESHAM FURNS - Uploads Router
Image upload endpoints
"""
from fastapi import APIRouter, File, UploadFile, HTTPException, status
from app.utils.image_validator import validate_image
from app.services.storage_service import storage_service

router = APIRouter(prefix="/api/uploads", tags=["Uploads"])


@router.post("/image")
async def upload_image(
    file: UploadFile = File(..., description="Image file (max 5MB, JPG/PNG/WebP)"),
    folder: str = "general",
):
    """
    Upload a single image
    Returns: { "url": "https://...", "success": true }
    """
    # Validate
    file_bytes, ext = await validate_image(file)
    
    # Upload to Supabase Storage
    url = storage_service.upload_image(
        file_bytes=file_bytes,
        file_extension=ext,
        folder=folder,
    )
    
    if not url:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to upload image",
        )
    
    return {
        "success": True,
        "url": url,
        "filename": file.filename,
        "size": len(file_bytes),
    }