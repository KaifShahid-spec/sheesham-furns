"""
SHEESHAM FURNS - FastAPI Application Entry Point
"""
from fastapi import FastAPI
from app.config import settings
from app.middleware.cors import setup_cors
from app.middleware.error_handler import setup_error_handlers
from app.middleware.auth_middleware import setup_auth_middleware
from app.routers import (
    health,
    categories,
    products,
    uploads,
    custom_designs,
    payments,
    orders,
    admin,
    blog,
    seo,
    contact,
    reviews,
)


app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="Backend API for Sheesham Furns - Premium Sheesham Wood Furniture",
    docs_url="/docs",
    redoc_url="/redoc",
)

# ============================================================
# MIDDLEWARE SETUP (Order matters!)
# 1. CORS first — so every response (even errors) gets CORS headers
# 2. Auth middleware next — protects admin routes
# 3. Error handlers last — catches unhandled exceptions
# ============================================================
setup_cors(app)
setup_auth_middleware(app)
setup_error_handlers(app)

# ============================================================
# REGISTER ROUTERS
# ============================================================
app.include_router(health.router)
app.include_router(categories.router)
app.include_router(products.router)
app.include_router(uploads.router)
app.include_router(custom_designs.router)
app.include_router(payments.router)
app.include_router(orders.router)
app.include_router(admin.router)
app.include_router(blog.router)
app.include_router(seo.router)
app.include_router(contact.router)
app.include_router(reviews.router)


@app.get("/")
async def root():
    """Root endpoint — API info"""
    return {
        "app": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "environment": settings.ENVIRONMENT,
        "docs": "/docs",
        "health": "/api/health",
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=settings.DEBUG,
    )