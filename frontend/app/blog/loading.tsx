export default function Loading() {
  return (
    <div className="bg-stone-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="h-4 bg-gray-200 rounded w-32 mb-3 animate-pulse"></div>
          <div className="h-10 bg-gray-200 rounded w-64 animate-pulse"></div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="text-center py-20">
          <div className="inline-block w-10 h-10 border-4 border-amber-700 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    </div>
  );
}