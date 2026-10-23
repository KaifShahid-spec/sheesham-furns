"""
SHEESHAM FURNS - Supabase Client
Singleton client for database + storage access
"""
from functools import lru_cache
from supabase import create_client, Client
from app.config import settings


@lru_cache
def get_supabase() -> Client:
    """
    Get Supabase client (service role - full admin access)
    Use this for backend operations only
    """
    return create_client(
        settings.SUPABASE_URL,
        settings.SUPABASE_SERVICE_KEY,
    )


@lru_cache
def get_supabase_anon() -> Client:
    """
    Get Supabase client with anon key (public access, respects RLS)
    Use this for user-facing operations
    """
    return create_client(
        settings.SUPABASE_URL,
        settings.SUPABASE_ANON_KEY,
    )


# Global client instance
supabase: Client = get_supabase()