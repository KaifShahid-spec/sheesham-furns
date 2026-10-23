"""
SHEESHAM FURNS - Security Utilities
Verifies Supabase JWT tokens for admin authentication
"""
from typing import Optional
from fastapi import HTTPException, status
from app.db.supabase_client import get_supabase_anon


class AuthError(HTTPException):
    """Custom auth error"""
    def __init__(self, detail: str = "Not authenticated"):
        super().__init__(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=detail,
            headers={"WWW-Authenticate": "Bearer"},
        )


def verify_supabase_token(token: str) -> Optional[dict]:
    """
    Verify a Supabase JWT token and return user data.
    Uses Supabase Auth API (get_user) — works with both legacy and new JWT systems.
    Returns: dict with user info (id, email, etc.) or None
    """
    try:
        # Use Supabase Auth API to validate token
        client = get_supabase_anon()
        response = client.auth.get_user(token)
        
        if response and response.user:
            return {
                "id": response.user.id,
                "email": response.user.email,
                "user_metadata": response.user.user_metadata or {},
            }
        return None
    except Exception as e:
        print(f"Token verification failed: {e}")
        return None


def extract_bearer_token(authorization: Optional[str]) -> str:
    """
    Extract token from 'Bearer <token>' format
    Raises AuthError if invalid
    """
    if not authorization:
        raise AuthError("Missing Authorization header")
    
    parts = authorization.split()
    if len(parts) != 2 or parts[0].lower() != "bearer":
        raise AuthError("Invalid Authorization header format. Use: Bearer <token>")
    
    return parts[1]