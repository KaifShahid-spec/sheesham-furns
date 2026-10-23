"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { API_URL } from "@/lib/constants";
import ReactMarkdown from "react-markdown";

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt?: string;
  content: string;
  cover_image_url?: string;
  author: string;
  category?: string;
  tags?: string[];
  read_time_minutes: number;
  published_at?: string;
  meta_title?: string;
  meta_description?: string;
}

export default function BlogPostPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function fetchPost() {
      setLoading(true);
      setNotFound(false);
      try {
        const response = await fetch(`${API_URL}/api/blog/${slug}`);
        if (!response.ok) {
          throw new Error("Post not found");
        }
        const data = await response.json();
        setPost(data);
      } catch (error) {
        console.error("Failed to fetch post:", error);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    }
    fetchPost();
  }, [slug]);

  if (loading) {
    return (
      <div className="bg-stone-50 min-h-screen flex items-center justify-center py-20">
        <div className="inline-block w-10 h-10 border-4 border-amber-700 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (notFound || !post) {
    return (
      <div className="bg-stone-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="text-center py-20 bg-white rounded-lg border border-dashed border-gray-300">
            <div className="text-5xl mb-4">🔍</div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              Post not found
            </h1>
            <p className="text-gray-600 mb-6">
              The blog post you're looking for doesn't exist or has been removed.
            </p>
            <Link
              href="/blog"
              className="inline-block px-6 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded transition-colors"
            >
              Back to Blog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const publishedDate = post.published_at
    ? new Date(post.published_at).toLocaleDateString("en-PK", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <nav className="text-sm text-gray-500">
            <Link href="/" className="hover:text-amber-700">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/blog" className="hover:text-amber-700">
              Blog
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-800 line-clamp-1">{post.title}</span>
          </nav>
        </div>
      </div>

      {/* Article */}
      <article className="max-w-4xl mx-auto px-4 py-10">
        {/* Cover Image */}
        {post.cover_image_url && (
          <div className="aspect-video relative bg-gray-100 rounded-lg overflow-hidden mb-8">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${post.cover_image_url})` }}
            />
          </div>
        )}

        {/* Meta */}
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
          {post.category && (
            <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded font-medium">
              {post.category}
            </span>
          )}
          <span>{post.read_time_minutes} min read</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          {post.title}
        </h1>

        {/* Author + Date */}
        <div className="flex items-center gap-3 text-sm text-gray-500 mb-8 pb-8 border-b border-gray-200">
          <span>By {post.author}</span>
          {publishedDate && (
            <>
              <span>·</span>
              <span>{publishedDate}</span>
            </>
          )}
        </div>

        {/* Excerpt */}
        {post.excerpt && (
          <p className="text-lg text-gray-700 italic mb-8 pl-4 border-l-4 border-amber-700">
            {post.excerpt}
          </p>
        )}

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="mt-10 pt-6 border-t border-gray-200">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-stone-100 text-gray-600 px-3 py-1 rounded"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Back */}
        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-block px-6 py-2 border border-amber-700 text-amber-700 hover:bg-amber-50 rounded transition-colors"
          >
            ← Back to Blog
          </Link>
        </div>
      </article>
    </div>
  );
}