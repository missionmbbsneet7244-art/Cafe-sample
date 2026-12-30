import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, MessageSquarePlus, Star, X } from 'lucide-react';
import type { GuestReview, MenuItem } from '../types/cafe';

interface ReviewsSectionProps {
  reviews: GuestReview[];
  menuItems: MenuItem[];
  onAddReview: (review: Omit<GuestReview, 'id' | 'date'>) => void;
}

function StarRow({
  rating,
  size = 'sm',
}: {
  rating: number;
  size?: 'sm' | 'md';
}) {
  const iconClass = size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5';
  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          aria-hidden="true"
          className={`${iconClass} ${
            star <= rating
              ? 'fill-[#0E3823] text-[#0E3823]'
              : 'fill-transparent text-[#90B5A0]'
          }`}
        />
      ))}
    </div>
  );
}

export function ReviewsSection({
  reviews,
  menuItems,
  onAddReview,
}: ReviewsSectionProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');
  const [dish, setDish] = useState('Plain Dosa');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState<string | null>(null);

  const avgRating = useMemo(() => {
    if (reviews.length === 0) return '0.0';
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const visibleReviews = showAll ? reviews : reviews.slice(0, 3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedAuthor = author.trim();
    const trimmedComment = comment.trim();
    if (!trimmedAuthor || !trimmedComment) {
      setError('Please enter your name and a short review.');
      return;
    }

    onAddReview({
      author: trimmedAuthor,
      location: location.trim() || 'Guest',
      dish,
      rating,
      comment: trimmedComment,
    });

    setAuthor('');
    setLocation('');
    setDish('Plain Dosa');
    setRating(5);
    setComment('');
    setError(null);
    setFormOpen(false);
    setShowAll(false);
  };

  return (
    <section
      id="reviews"
      aria-label="Guest reviews"
      className="border-b border-[#DCE7E0] bg-[#F6FAF7] py-10 pattern-banana-light sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Refined Editorial Summary Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <h2 className="font-display text-2xl font-medium tracking-[-0.015em] text-[#0E3823] sm:text-3xl">
              Guest <span className="italic font-normal">Reviews</span>
            </h2>
            <span className="hidden h-5 w-px self-center bg-[#C8DCD0] sm:inline-block" aria-hidden="true" />
            <div className="flex items-center gap-2.5">
              <span className="font-display text-xl font-medium tabular-nums text-[#0E3823]">
                {avgRating}
              </span>
              <StarRow rating={Math.round(Number(avgRating))} size="md" />
              <span className="text-xs font-medium text-[#2A4938] tabular-nums">
                · {reviews.length} {reviews.length === 1 ? 'guest note' : 'guest notes'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {reviews.length > 3 && (
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex min-h-[38px] items-center gap-1 rounded-full border border-[#C8DCD0] bg-white px-4 py-1.5 text-xs font-semibold text-[#164D31] transition-colors hover:bg-[#EBF2ED] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{showAll ? 'Show Fewer' : `View All (${reviews.length})`}</span>
                {showAll ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setFormOpen((prev) => !prev);
                setError(null);
              }}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#0E3823] bg-white px-4 py-1.5 text-xs font-semibold text-[#0E3823] transition-colors hover:bg-[#0E3823] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              {formOpen ? (
                <>
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Close Form</span>
                </>
              ) : (
                <>
                  <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Write a Review</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Inline Write-a-Review Form */}
        {formOpen && (
          <form
            onSubmit={handleSubmit}
            className="animate-soft-reveal mt-6 rounded-2xl border border-[#C8DCD0] bg-white p-6 card-elevated"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label
                  htmlFor="review-author"
                  className="block text-xs font-semibold text-[#0E3823]"
                >
                  Your Name
                </label>
                <input
                  id="review-author"
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Aarav Nair"
                  className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#C8DCD0] bg-[#F6FAF7] px-3.5 text-sm text-[#0E3823] placeholder:text-[#4F6D5C] focus:border-[#0E3823] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="review-location"
                  className="block text-xs font-semibold text-[#0E3823]"
                >
                  Neighbourhood (Optional)
                </label>
                <input
                  id="review-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Indiranagar"
                  className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#C8DCD0] bg-[#F6FAF7] px-3.5 text-sm text-[#0E3823] placeholder:text-[#4F6D5C] focus:border-[#0E3823] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="review-dish"
                  className="block text-xs font-semibold text-[#0E3823]"
                >
                  Favourite Dish
                </label>
                <select
                  id="review-dish"
                  value={dish}
                  onChange={(e) => setDish(e.target.value)}
                  className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#C8DCD0] bg-[#F6FAF7] px-3 text-sm text-[#0E3823] focus:border-[#0E3823] focus:bg-white focus:outline-none cursor-pointer"
                >
                  {menuItems.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#0E3823]">
                  Your Rating
                </span>
                <div className="mt-2.5 flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} out of 5 stars`}
                      aria-pressed={star <= rating}
                      className="rounded p-1 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-[#0E3823] cursor-pointer"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          star <= rating
                            ? 'fill-[#0E3823] text-[#0E3823]'
                            : 'fill-transparent text-[#90B5A0]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="review-comment"
                className="block text-xs font-semibold text-[#0E3823]"
              >
                Your Experience
              </label>
              <textarea
                id="review-comment"
                rows={2}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share what you loved about the Plain Dosa, filter kaapi, or atmosphere..."
                className="mt-1.5 w-full rounded-lg border border-[#C8DCD0] bg-[#F6FAF7] px-3.5 py-2.5 text-sm text-[#0E3823] placeholder:text-[#4F6D5C] focus:border-[#0E3823] focus:bg-white focus:outline-none"
              />
            </div>

            {error && (
              <p className="mt-2 text-xs font-semibold text-[#0E3823]" role="alert">
                {error}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setFormOpen(false);
                  setError(null);
                }}
                className="min-h-[40px] rounded-full border border-[#C8DCD0] bg-white px-5 py-2 text-xs font-semibold text-[#164D31] hover:bg-[#F6FAF7] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[40px] rounded-full bg-[#0E3823] px-6 py-2 text-xs font-semibold text-white hover:bg-[#164D31] cursor-pointer"
              >
                Submit Review
              </button>
            </div>
          </form>
        )}

        {/* Serene 3-column Review Cards */}
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between gap-5 rounded-2xl border border-[#DCE7E0] bg-white p-6 transition-transform duration-200 hover:-translate-y-0.5 card-elevated"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <StarRow rating={review.rating} />
                  <span className="text-xs text-[#3F5F4D] whitespace-nowrap">
                    {review.date}
                  </span>
                </div>
                <p className="font-display text-[15px] italic leading-relaxed text-[#0E3823]">
                  “{review.comment}”
                </p>
              </div>

              <div className="border-t border-[#EBF2ED] pt-3.5">
                <p className="text-sm font-semibold text-[#0E3823]">
                  {review.author}
                </p>
                <p className="mt-0.5 text-xs text-[#3F5F4D] truncate">
                  {review.location} · {review.dish}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
