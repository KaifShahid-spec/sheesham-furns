export default function Loading() {
  return (
    <div className="bg-stone-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="h-4 bg-gray-200 rounded w-64 animate-pulse"></div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="aspect-video bg-gray-200 rounded-lg mb-8 animate-pulse"></div>
        <div className="space-y-4">
          <div className="h-10 bg-gray-200 rounded w-3/4 animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded w-1/3 animate-pulse"></div>
          <div className="h-32 bg-gray-200 rounded animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}