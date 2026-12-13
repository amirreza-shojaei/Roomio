
"use client";

import ReviewsHeader from "./reviewsHeader";
import ReviewsStats from "./reviewsStats";
import ReviewsFilters from "./reviewsFilters";
import ReviewsList from "./reviewsList";

import { useReviews } from "../hooks/useReviews";

export default function ReviewsPage() {
  const {
    reviews,
    stats,
    filters,
    updateRating,
    updateSort,
    resetFilters,
  } = useReviews();

  return (
    <main className="mx-auto w-full max-w-[1370px] space-y-5 px-4 py-6 sm:px-6">
      <ReviewsHeader />

      <ReviewsStats stats={stats} />

      <ReviewsFilters
        filters={filters}
        onRatingChange={updateRating}
        onSortChange={updateSort}
        onReset={resetFilters}
      />

      <ReviewsList reviews={reviews} />
    </main>
  );
}
