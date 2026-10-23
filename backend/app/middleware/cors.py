"""
SHEESHAM FURNS - CORS Middleware
Allows frontend (Next.js) to call this API
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings


def setup_cors(app: FastAPI) -> None:
    """Setup CORS middleware on FastAPI app"""
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],  # 👈 'settings.cors_origins_list' ko hata kar '*' kar do
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
        
    )