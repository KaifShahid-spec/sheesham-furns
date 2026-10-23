"""
SHEESHAM FURNS - Health Check Router
"""
from fastapi import APIRouter
from app.config import settings

router = APIRouter(prefix="/api", tags=["Health"])


@router.get("/health")
async def health_check():
    """Health check endpoint - returns API status"""
    return {
        "status": "healthy",
        "app_name": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "environment": settings.ENVIRONMENT,
    }


@router.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Welcome to Sheesham Furns API",
        "docs": "/docs",
        "health": "/api/health",
    }