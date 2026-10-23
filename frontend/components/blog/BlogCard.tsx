import Link from "next/link";

export interface BlogPostListItem {
  id: string;
  slug: string;
  title: string;
  excerpt?: string;
  cover_image_url?: string;
  author: string;
  category?: string;
  tags?: string[];
  read_time_minutes: number;
  published_at?: string;
}

interface BlogCardProps {
  post: BlogPostListItem;
}

export default function BlogCard({ post }: BlogCardProps) {
  const publishedDate = post.published_at
    ? new Date(post.published_at).toLocaleDateString("en-PK", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all"
    >
      {/* Image */}
      <div className="aspect-video relative bg-gray-100">
        {post.cover_image_url ? (
          <div
            className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
            style={{ backgroundImage: `url(${post.cover_image_url})` }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-5xl">
            📝
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category + Read time */}
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
          {post.category && (
            <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded font-medium">
              {post.category}
            </span>
          )}
          <span>{post.read_time_minutes} min read</span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-2 group-hover:text-amber-800 transition-colors">
          {post.title}
        </h3>

        {/* Excerpt */}
        {post.excerpt && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-3">
            {post.excerpt}
          </p>
        )}

        {/* Meta */}
        <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100">
          <span>{post.author}</span>
          {publishedDate && <span>{publishedDate}</span>}
        </div>
      </div>
    </Link>
  );
}