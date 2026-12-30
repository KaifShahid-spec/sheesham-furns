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

    # Environment se CORS_ORIGINS read karo (comma-separated) — production + dev dono mein
    cors_origins = getattr(settings, "CORS_ORIGINS", None)
    if cors_origins:
        if isinstance(cors_origins, str):
            origins.extend([o.strip() for o in cors_origins.split(",") if o.strip()])
        elif isinstance(cors_origins, list):
            origins.extend(cors_origins)

    # FRONTEND_URL bhi add karo (agar set hai) — har environment mein
    frontend_url = getattr(settings, "FRONTEND_URL", None)
    if frontend_url:
        origins.append(frontend_url.rstrip("/"))

    # Environment detection
    env = getattr(settings, "ENVIRONMENT", "development").lower()

    # In development, allow local network mobile testing
    if env in ("development", "dev", "local"):
        origins.extend([
            "http://192.168.1.27:3000",
            "http://192.168.1.27:8000",
            "http://192.168.1.27",
        ])
        origin_regex = r"^http://(192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+):3000$"
    else:
        # Production: only explicit origins, no regex
        origin_regex = None

    # Remove duplicates & empty strings
    origins = [o for o in dict.fromkeys(origins) if o and o != "*"]

    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_origin_regex=origin_regex,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
        expose_headers=["*"],
    )