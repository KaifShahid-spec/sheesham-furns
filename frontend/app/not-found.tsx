import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-amber-800 mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-2">Page not found</p>
        <p className="text-gray-500 mb-8">
          The page you're looking for doesn't exist.
        </p>
        <div className="flex gap-3 justify-center">
          <Link
            href="/"
            className="px-6 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded transition-colors"
          >
            Go Home
          </Link>
          <Link
            href="/shop"
            className="px-6 py-2 border border-amber-700 text-amber-700 hover:bg-amber-50 rounded transition-colors"
          >
            Shop
          </Link>
        </div>
      </div>
    </div>
  );
}