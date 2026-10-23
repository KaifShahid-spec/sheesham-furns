"""
SHEESHAM FURNS - FastAPI Dependencies
Reusable dependencies for auth, admin checks, etc.
"""
from typing import Optional
from fastapi import Header, HTTPException, status
from app.core.security import verify_supabase_token, extract_bearer_token, AuthError
from app.db.supabase_client import supabase


def get_current_user(authorization: Optional[str] = Header(None)) -> dict:
    """
    Get current authenticated user (any logged-in user)
    Requires: Authorization: Bearer <token>
    """
    token = extract_bearer_token(authorization)
    user = verify_supabase_token(token)
    
    if not user:
        raise AuthError("Invalid or expired token")
    
    return user


def get_current_admin(authorization: Optional[str] = Header(None)) -> dict:
    """
    Get current authenticated ADMIN user
    Verifies:
    1. Valid JWT token
    2. User exists in user_profiles with role = admin/super_admin
    3. User is_active = true
    """
    # Step 1: Verify token
    token = extract_bearer_token(authorization)
    user = verify_supabase_token(token)
    
    if not user:
        raise AuthError("Invalid or expired token")
    
    # Step 2: Check admin role in user_profiles
    try:
        response = (
            supabase.table("user_profiles")
            .select("id, email, full_name, role, is_active")
            .eq("id", user["id"])
            .execute()
        )
        
        if not response.data or len(response.data) == 0:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="User profile not found",
            )
        
        profile = response.data[0]
        
        if profile["role"] not in ("admin", "super_admin"):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Admin access required",
            )
        
        if not profile["is_active"]:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Account is inactive",
            )
        
        return {
            "id": profile["id"],
            "email": profile["email"],
            "full_name": profile.get("full_name"),
            "role": profile["role"],
        }
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error checking admin status: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to verify admin status",
        )