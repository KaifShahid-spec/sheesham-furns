"""
SHEESHAM FURNS - Image Validator
Validates uploaded images (MIME type, size, dimensions)
"""
import io
from typing import Tuple
from fastapi import UploadFile, HTTPException, status
from PIL import Image

# Config
MAX_FILE_SIZE = 5 * 1024 * 1024  # 5 MB
ALLOWED_MIME_TYPES = {"image/jpeg", "image/png", "image/webp"}
ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
MIN_DIMENSION = 200  # pixels
MAX_DIMENSION = 5000  # pixels


async def validate_image(file: UploadFile) -> Tuple[bytes, str]:
    """
    Validate uploaded image file.
    Returns: (file_bytes, extension)
    Raises: HTTPException if invalid
    """
    # Check filename
    if not file.filename:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No filename provided",
        )
    
    # Check extension
    ext = "." + file.filename.rsplit(".", 1)[-1].lower() if "." in file.filename else ""
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid file extension. Allowed: {', '.join(ALLOWED_EXTENSIONS)}",
        )
    
    # Read file
    contents = await file.read()
    
    # Check size
    if len(contents) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"File too large. Max: {MAX_FILE_SIZE // (1024*1024)} MB",
        )
    
    if len(contents) == 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Empty file",
        )
    
    # Check MIME type via Pillow (content-based verification)
    try:
        img = Image.open(io.BytesIO(contents))
        img.verify()  # Verify it's a valid image
        
        # Re-open for dimension check (verify() closes the file)
        img = Image.open(io.BytesIO(contents))
        width, height = img.size
        
        if width < MIN_DIMENSION or height < MIN_DIMENSION:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Image too small. Min: {MIN_DIMENSION}x{MIN_DIMENSION}px",
            )
        
        if width > MAX_DIMENSION or height > MAX_DIMENSION:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Image too large. Max: {MAX_DIMENSION}x{MAX_DIMENSION}px",
            )
        
        # Check MIME type
        if img.format:
            mime = f"image/{img.format.lower()}"
            if mime not in ALLOWED_MIME_TYPES and img.format.lower() != "jpeg":
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Invalid image format: {img.format}",
                )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid image file: {str(e)}",
        )
    
    # Normalize extension
    if ext == ".jpeg":
        ext = ".jpg"
    
    return contents, ext