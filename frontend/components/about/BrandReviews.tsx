"use client";

import { useEffect, useState } from "react";
import { API_URL } from "@/lib/constants";

interface Review {
  id: string;
  customer_name: string;
  customer_city?: string;
  rating: number;
  comment: string;
  created_at: string;
  review_type: string;
}

interface ReviewStats {
  total: number;
  average: number;
  breakdown: Record<string, number>;
}

export default function BrandReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [stats, setStats] = useState<ReviewStats>({
    total: 0,
    average: 0,
    breakdown: {},
  });
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    customer_name: "",
    customer_city: "",
    rating: 5,
    comment: "",
  });

  // Fetch brand reviews
  useEffect(() => {
    async function fetchReviews() {
      try {
        const res = await fetch(`${API_URL}/api/reviews/brand`);
        const data = await res.json();
        setReviews(data.reviews || []);
        setStats(data.stats || { total: 0, average: 0, breakdown: {} });
      } catch (err) {
        console.error("Failed to fetch brand reviews:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchReviews();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch(`${API_URL}/api/reviews/brand`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to submit review");
      }

      // Refresh reviews
      const refreshRes = await fetch(`${API_URL}/api/reviews/brand`);
      const refreshData = await refreshRes.json();
      setReviews(refreshData.reviews || []);
      setStats(refreshData.stats || { total: 0, average: 0, breakdown: {} });

      setSubmitted(true);
      setShowForm(false);
      setForm({ customer_name: "", customer_city: "", rating: 5, comment: "" });

      setTimeout(() => setSubmitted(false), 5000);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to submit";
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (rating: number, size = "text-base") => {
    return (
      <div className={`flex gap-0.5 ${size}`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={star <= rating ? "text-amber-500" : "text-gray-300"}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  if (loading) return null;

  return (
    <section className="mt-20 pt-16 border-t border-gray-200">
      {/* Header */}
      <div className="text-center mb-12">
        <p className="text-xs md:text-sm text-amber-700 uppercase tracking-[0.3em] font-bold mb-3">
          Customer Feedback
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 mb-4">
          Share Your <em className="italic text-amber-700">Experience</em>
        </h2>
        <p className="text-gray-600 text-sm max-w-2xl mx-auto">
          Tell us about your journey with Sheesham Furns — your feedback helps
          us craft better.
        </p>
      </div>

      {/* Success Message */}
      {submitted && (
        <div className="max-w-3xl mx-auto bg-green-50 border border-green-200 text-green-800 px-5 py-4 rounded-lg mb-8">
          ✓ Thank you! Your review has been posted.
        </div>
      )}

      {/* Stats */}
      {stats.total > 0 && (
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-sm p-6 mb-10 flex flex-col md:flex-row items-center gap-8 border border-gray-100">
          <div className="text-center">
            <p className="text-5xl font-serif font-bold text-amber-800">
              {stats.average}
            </p>
            <div className="flex justify-center my-2">
              {renderStars(Math.round(stats.average), "text-xl")}
            </div>
            <p className="text-xs text-gray-500">
              Based on {stats.total} review{stats.total > 1 ? "s" : ""}
            </p>
          </div>

          <div className="flex-1 w-full">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = stats.breakdown[star] || 0;
              const pct = stats.total ? (count / stats.total) * 100 : 0;
              return (
                <div key={star} className="flex items-center gap-3 mb-1.5">
                  <span className="text-xs text-gray-600 w-8">{star} ★</span>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-500 w-8 text-right">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Write Review Button / Form */}
      <div className="max-w-3xl mx-auto">
        {!showForm && (
          <div className="text-center mb-10">
            <button
              onClick={() => setShowForm(true)}
              className="px-8 py-4 bg-amber-700 hover:bg-amber-800 text-white font-semibold rounded uppercase tracking-[0.15em] text-xs transition-colors"
            >
              ✍️ Write Your Review
            </button>
          </div>
        )}

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 mb-10"
          >
            <h3 className="font-serif text-2xl text-gray-900 mb-6">
              Share Your Experience
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  value={form.customer_name}
                  onChange={(e) =>
                    setForm({ ...form, customer_name: e.target.value })
                  }
                  required
                  minLength={2}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded focus:outline-none focus:border-amber-700"
                  placeholder="Muhammad Ahmed"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Your City
                </label>
                <input
                  type="text"
                  value={form.customer_city}
                  onChange={(e) =>
                    setForm({ ...form, customer_city: e.target.value })
                  }
                  className="w-full px-4 py-2.5 border border-gray-300 rounded focus:outline-none focus:border-amber-700"
                  placeholder="Lahore"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rating *
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setForm({ ...form, rating: star })}
                    className={`text-4xl transition-colors ${
                      star <= form.rating ? "text-amber-500" : "text-gray-300"
                    } hover:text-amber-500`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Your Review *
              </label>
              <textarea
                value={form.comment}
                onChange={(e) => setForm({ ...form, comment: e.target.value })}
                required
                minLength={10}
                rows={5}
                className="w-full px-4 py-2.5 border border-gray-300 rounded focus:outline-none focus:border-amber-700"
                placeholder="Tell us about your experience with Sheesham Furns..."
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4 text-sm">
                {error}
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="px-8 py-3 bg-amber-700 hover:bg-amber-800 disabled:bg-gray-400 text-white font-semibold rounded uppercase tracking-[0.15em] text-xs transition-colors"
              >
                {submitting ? "Posting..." : "Post Review"}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-6 py-3 border border-gray-300 text-gray-700 hover:bg-stone-50 font-semibold rounded uppercase tracking-[0.15em] text-xs transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Reviews List */}
        {reviews.length > 0 && (
          <div className="space-y-5">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-white border border-gray-100 rounded-lg p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-700 text-white rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                    {review.customer_name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <p className="font-bold text-gray-800">
                        {review.customer_name}
                      </p>
                      {review.customer_city && (
                        <span className="text-xs text-gray-500">
                          📍 {review.customer_city}
                        </span>
                      )}
                      {review.review_type === "product" && (
                        <span className="text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded">
                          Verified Purchase
                        </span>
                      )}
                      <span className="text-xs text-gray-400 ml-auto">
                        {new Date(review.created_at).toLocaleDateString("en-PK")}
                      </span>
                    </div>
                    {renderStars(review.rating)}
                    <p className="text-sm text-gray-700 leading-relaxed mt-3">
                      {review.comment}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}