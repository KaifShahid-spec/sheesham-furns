"""
SHEESHAM FURNS - Blog Service
"""
from typing import Optional, Dict, Any
from app.db.supabase_client import supabase


class BlogService:
    """Service for blog operations"""

    @staticmethod
    def get_published_posts(
        category: Optional[str] = None,
        tag: Optional[str] = None,
        page: int = 1,
        page_size: int = 9,
    ) -> Dict[str, Any]:
        """Get all published blog posts (paginated)"""
        try:
            query = supabase.table("blog_posts").select(
                "id, slug, title, excerpt, cover_image_url, author, category, tags, read_time_minutes, published_at",
                count="exact"
            ).eq("is_published", True)

            if category:
                query = query.eq("category", category)

            if tag:
                query = query.contains("tags", [tag])

            query = query.order("published_at", desc=True)
            offset = (page - 1) * page_size
            query = query.range(offset, offset + page_size - 1)

            response = query.execute()

            return {
                "total": response.count or 0,
                "page": page,
                "page_size": page_size,
                "posts": response.data or [],
            }
        except Exception as e:
            print(f"Error fetching blog posts: {e}")
            return {"total": 0, "page": page, "page_size": page_size, "posts": []}

    @staticmethod
    def get_post_by_slug(slug: str, increment_view: bool = False) -> Optional[dict]:
        """Get single blog post by slug"""
        try:
            response = (
                supabase.table("blog_posts")
                .select("*")
                .eq("slug", slug)
                .eq("is_published", True)
                .execute()
            )
            if response.data and len(response.data) > 0:
                post = response.data[0]
                
                # Increment view count (fire and forget)
                if increment_view:
                    try:
                        supabase.table("blog_posts").update({
                            "view_count": (post.get("view_count") or 0) + 1
                        }).eq("id", post["id"]).execute()
                    except Exception:
                        pass
                
                return post
            return None
        except Exception as e:
            print(f"Error fetching post {slug}: {e}")
            return None

    @staticmethod
    def get_featured_posts(limit: int = 3) -> list:
        """Get latest 3 posts for homepage/featured section"""
        try:
            response = (
                supabase.table("blog_posts")
                .select("id, slug, title, excerpt, cover_image_url, author, category, tags, read_time_minutes, published_at")
                .eq("is_published", True)
                .order("published_at", desc=True)
                .limit(limit)
                .execute()
            )
            return response.data or []
        except Exception as e:
            print(f"Error fetching featured posts: {e}")
            return []

    @staticmethod
    def get_related_posts(post_id: str, category: Optional[str], limit: int = 3) -> list:
        """Get related posts (same category, excluding current)"""
        try:
            query = (
                supabase.table("blog_posts")
                .select("id, slug, title, excerpt, cover_image_url, published_at")
                .eq("is_published", True)
                .neq("id", post_id)
            )
            
            if category:
                query = query.eq("category", category)
            
            query = query.order("published_at", desc=True).limit(limit)
            response = query.execute()
            
            return response.data or []
        except Exception as e:
            print(f"Error fetching related posts: {e}")
            return []


blog_service = BlogService()