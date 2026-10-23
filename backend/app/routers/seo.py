"""
SHEESHAM FURNS - SEO Router
Provides sitemap data + meta tags for frontend
"""
from fastapi import APIRouter, HTTPException, status
from app.db.supabase_client import supabase

router = APIRouter(prefix="/api/seo", tags=["SEO"])


@router.get("/sitemap")
async def get_sitemap_data():
    """
    Get all URLs for sitemap.xml generation
    Frontend consumes this and generates sitemap.xml
    """
    try:
        sitemap = {
            "static_pages": [
                {"url": "/", "priority": 1.0, "changefreq": "weekly"},
                {"url": "/shop", "priority": 0.9, "changefreq": "daily"},
                {"url": "/about", "priority": 0.6, "changefreq": "monthly"},
                {"url": "/contact", "priority": 0.6, "changefreq": "monthly"},
                {"url": "/our-store", "priority": 0.5, "changefreq": "monthly"},
                {"url": "/custom-design", "priority": 0.8, "changefreq": "weekly"},
                {"url": "/blog", "priority": 0.7, "changefreq": "weekly"},
            ],
            "categories": [],
            "products": [],
            "blog_posts": [],
        }
        
        # Categories
        cat_response = (
            supabase.table("categories")
            .select("slug, updated_at")
            .eq("is_active", True)
            .execute()
        )
        sitemap["categories"] = [
            {
                "url": f"/shop/{c['slug']}",
                "priority": 0.8,
                "changefreq": "weekly",
                "lastmod": c.get("updated_at"),
            }
            for c in (cat_response.data or [])
        ]
        
        # Products
        prod_response = (
            supabase.table("products")
            .select("slug, category_id, updated_at, categories(slug)")
            .eq("is_available", True)
            .execute()
        )
        for p in (prod_response.data or []):
            cat = p.get("categories") or {}
            cat_slug = cat.get("slug", "unknown")
            sitemap["products"].append({
                "url": f"/shop/{cat_slug}/{p['slug']}",
                "priority": 0.7,
                "changefreq": "weekly",
                "lastmod": p.get("updated_at"),
            })
        
        # Blog posts
        blog_response = (
            supabase.table("blog_posts")
            .select("slug, updated_at, published_at")
            .eq("is_published", True)
            .execute()
        )
        sitemap["blog_posts"] = [
            {
                "url": f"/blog/{b['slug']}",
                "priority": 0.6,
                "changefreq": "monthly",
                "lastmod": b.get("updated_at") or b.get("published_at"),
            }
            for b in (blog_response.data or [])
        ]
        
        return sitemap
    except Exception as e:
        print(f"Error generating sitemap: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to generate sitemap",
        )


@router.get("/meta/category/{slug}")
async def get_category_meta(slug: str):
    """Get SEO meta tags for a category page"""
    try:
        response = (
            supabase.table("categories")
            .select("slug, name, description, meta_title, meta_description, og_image_url, canonical_url, keywords")
            .eq("slug", slug)
            .eq("is_active", True)
            .execute()
        )
        if not response.data or len(response.data) == 0:
            raise HTTPException(status_code=404, detail="Category not found")
        
        return response.data[0]
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error fetching category meta: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch meta")


@router.get("/meta/product/{slug}")
async def get_product_meta(slug: str):
    """Get SEO meta tags for a product page"""
    try:
        response = (
            supabase.table("products")
            .select("slug, name, short_description, meta_title, meta_description, og_image_url, canonical_url, keywords, images")
            .eq("slug", slug)
            .eq("is_available", True)
            .execute()
        )
        if not response.data or len(response.data) == 0:
            raise HTTPException(status_code=404, detail="Product not found")
        
        return response.data[0]
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error fetching product meta: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch meta")