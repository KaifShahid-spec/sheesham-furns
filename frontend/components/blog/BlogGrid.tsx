import BlogCard, { BlogPostListItem } from "./BlogCard";

interface BlogGridProps {
  posts: BlogPostListItem[];
}

export default function BlogGrid({ posts }: BlogGridProps) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-lg border border-dashed border-gray-300">
        <div className="text-5xl mb-4">📝</div>
        <h3 className="text-lg font-semibold text-gray-700 mb-2">
          No blog posts yet
        </h3>
        <p className="text-gray-500 text-sm">
          Check back soon for furniture tips, care guides, and design ideas.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
}