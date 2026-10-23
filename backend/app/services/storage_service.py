"""
SHEESHAM FURNS - Storage Service
Handles file uploads to Supabase Storage
"""
import uuid
from datetime import datetime
from typing import Optional
from app.db.supabase_client import supabase
from app.config import settings


class StorageService:
    """Service for Supabase Storage operations"""

    @staticmethod
    def upload_image(
        file_bytes: bytes,
        file_extension: str,
        folder: str = "general",
        custom_filename: Optional[str] = None,
    ) -> Optional[str]:
        """
        Upload image to Supabase Storage
        Returns: public URL or None if failed
        """
        try:
            # Generate unique filename
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            unique_id = uuid.uuid4().hex[:8]
            
            if custom_filename:
                filename = f"{folder}/{custom_filename}_{timestamp}_{unique_id}{file_extension}"
            else:
                filename = f"{folder}/{timestamp}_{unique_id}{file_extension}"
            
            # Determine content type
            content_type = {
                ".jpg": "image/jpeg",
                ".jpeg": "image/jpeg",
                ".png": "image/png",
                ".webp": "image/webp",
            }.get(file_extension.lower(), "image/jpeg")
            
            # Upload to Supabase Storage
            response = supabase.storage.from_(settings.SUPABASE_STORAGE_BUCKET).upload(
                path=filename,
                file=file_bytes,
                file_options={"content-type": content_type, "upsert": "false"},
            )
            
            # Get public URL
            public_url = supabase.storage.from_(settings.SUPABASE_STORAGE_BUCKET).get_public_url(filename)
            
            return public_url
        except Exception as e:
            print(f"Error uploading image: {e}")
            return None

    @staticmethod
    def delete_image(public_url: str) -> bool:
        """Delete image from storage by public URL"""
        try:
            # Extract path from URL
            # URL format: https://xxx.supabase.co/storage/v1/object/public/bucket/path
            if "/object/public/" in public_url:
                path = public_url.split("/object/public/", 1)[1]
                # Remove bucket name from path
                path = path.split("/", 1)[1] if "/" in path else path
                
                supabase.storage.from_(settings.SUPABASE_STORAGE_BUCKET).remove([path])
                return True
            return False
        except Exception as e:
            print(f"Error deleting image: {e}")
            return False


# Singleton
storage_service = StorageService()