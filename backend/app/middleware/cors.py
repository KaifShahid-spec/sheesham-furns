"""
SHEESHAM FURNS - CORS Middleware Setup
Handles Cross-Origin Resource Sharing for frontend (Next.js) and backend (FastAPI)
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings


def setup_cors(app: FastAPI) -> None:
    """Setup CORS middleware on FastAPI app"""

    # Base allowed origins
    origins = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://sheeshamfurns.com",
        "https://www.sheeshamfurns.com",
    ]

    # Environment detection
    env = getattr(settings, "ENVIRONMENT", "development").lower()

    # In development, allow local network mobile testing
    if env in ("development", "dev", "local"):
        origins.extend([
            "http://192.168.1.27:3000",
            "http://192.168.1.27:8000",
            "http://192.168.1.27",       # without port
        ])

        # Also add any custom frontend URL from env
        frontend_url = getattr(settings, "FRONTEND_URL", None)
        if frontend_url and frontend_url not in origins:
            origins.append(frontend_url.rstrip("/"))

        # Allow all local network IPs (192.168.x.x and 10.x.x.x) on port 3000
        # This handles DHCP IP changes automatically during dev
        origin_regex = r"^http://(192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+):3000$"
    else:
        # Production: only explicit origins, no regex
        origin_regex = None

    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_origin_regex=origin_regex,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
        expose_headers=["*"],
    )