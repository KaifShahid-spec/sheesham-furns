"""
SHEESHAM FURNS - Auth Middleware
Protects admin routes with Bearer token authentication.
Public storefront routes remain accessible without auth.
"""
from fastapi import Request, status
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware
from app.config import settings


class AuthMiddleware(BaseHTTPMiddleware):
    """
    Lightweight auth middleware:
    - Public routes: no auth required
    - Admin routes (/api/admin/*): require Bearer token
    """

    # Routes that never require authentication
    PUBLIC_PREFIXES = (
        "/api/products",
        "/api/categories",
        "/api/payment-methods",
        "/api/contact",
        "/api/custom-designs",
        "/api/bulk-enquiry",
        "/api/orders",
        "/api/reviews",
        "/api/blog",
        "/api/seo",
        "/api/uploads",
        "/api/health",
        "/docs",
        "/redoc",
        "/openapi.json",
    )

    async def dispatch(self, request: Request, call_next):
        path = request.url.path

        # 1. Always allow preflight OPTIONS (CORS)
        if request.method == "OPTIONS":
            return await call_next(request)

        # 2. Allow public routes
        if any(path.startswith(prefix) for prefix in self.PUBLIC_PREFIXES):
            return await call_next(request)

        # 3. Root & docs
        if path in ("/", "/docs", "/redoc", "/openapi.json"):
            return await call_next(request)

        # 4. Admin routes — require Bearer token
        if path.startswith("/api/admin"):
            auth_header = request.headers.get("Authorization")
            if not auth_header or not auth_header.startswith("Bearer "):
                return JSONResponse(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    content={
                        "success": False,
                        "error": "Authentication required",
                        "status_code": 401,
                    },
                )

            token = auth_header.split(" ", 1)[1].strip()
            if not token:
                return JSONResponse(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    content={
                        "success": False,
                        "error": "Invalid token",
                        "status_code": 401,
                    },
                )

            # Optional: verify token with your auth logic
            # Example: if not verify_token(token): return 401

        return await call_next(request)


def setup_auth_middleware(app):
    """Register auth middleware on FastAPI app"""
    app.add_middleware(AuthMiddleware)