"use client";

import { MessageSquare } from "lucide-react";

import useReviews from "../hooks/useReviews";

import ReviewStats from "./reviewStats";
import ReviewFilters from "./reviewFilters";
import ReviewCard from "./reviewCard";
import PersonReviewCard from "./personReviewCard";
import ReviewDetailsDialog from "./reviewDetailsDialog";

export default function ReviewsPage() {
  const {
    filteredReviews,
    stats,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    ratingFilter,
    setRatingFilter,
    typeFilter,
    setTypeFilter,
    sortBy,
    setSortBy,
    selectedReview,
    setSelectedReview,
    updateReviewStatus,
  } = useReviews();
  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-6">
      {/* Page Header */}
      <header>
        <span className="text-xs font-medium text-primary">
          مدیریت بازخوردها
        </span>

        <h1 className="mt-2 text-2xl font-bold text-foreground">
          نظرات و امتیازها
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          نظرات دانشجویان و امتیازهای ثبت‌شده برای اتاق‌ها را مدیریت کنید.
        </p>
      </header>

      {/* Statistics */}
      <ReviewStats stats={stats} />

      {/* Reviews Section */}
      <section className="overflow-hidden rounded-2xl border border-border bg-card">
        <ReviewFilters
          search={search}
          statusFilter={statusFilter}
          ratingFilter={ratingFilter}
          typeFilter={typeFilter}
          sortBy={sortBy}
          onSearchChange={setSearch}
          onStatusChange={setStatusFilter}
          onRatingChange={setRatingFilter}
          onTypeChange={setTypeFilter}
          onSortChange={setSortBy}
        />

        <div className="border-t border-border p-4">
          {/* List Header */}
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-foreground">فهرست نظرات</h2>

            <span className="text-xs text-muted-foreground">
              {filteredReviews.length} نظر
            </span>
          </div>

          {/* Reviews List */}
          {filteredReviews.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <MessageSquare
                size={36}
                strokeWidth={1.5}
                className="text-muted-foreground"
              />

              <p className="mt-4 text-sm text-muted-foreground">
                نظری با این مشخصات پیدا نشد.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {filteredReviews.map((review) =>
                review.type === "person" ? (
                  <PersonReviewCard
                    key={review.id}
                    review={review}
                    onView={setSelectedReview}
                  />
                ) : (
                  <ReviewCard
                    key={review.id}
                    review={review}
                    onView={setSelectedReview}
                  />
                ),
              )}
            </div>
          )}
        </div>
      </section>

      {/* Review Details Dialog */}
      {selectedReview && (
        <ReviewDetailsDialog
          review={selectedReview}
          onClose={() => setSelectedReview(null)}
          onStatusChange={updateReviewStatus}
        />
      )}
    </div>
  );
}
