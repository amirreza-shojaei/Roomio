
"use client";

import { useMemo, useState } from "react";

import { mockReviews } from "../data/mockReviews";
import {
  calculateReviewStats,
  filterReviews,
} from "../utils/review.utils";

import type { ReviewFilters } from "../types/review.types";

export function useReviews() {
  const [filters, setFilters] = useState<ReviewFilters>({
    rating: "all",
    sort: "newest",
  });

  const reviews = mockReviews;

  const stats = useMemo(
    () => calculateReviewStats(reviews),
    [reviews],
  );

  const filteredReviews = useMemo(
    () => filterReviews(reviews, filters),
    [reviews, filters],
  );

  const updateRating = (rating: ReviewFilters["rating"]) => {
    setFilters((current) => ({
      ...current,
      rating,
    }));
  };

  const updateSort = (sort: ReviewFilters["sort"]) => {
    setFilters((current) => ({
      ...current,
      sort,
    }));
  };

  const resetFilters = () => {
    setFilters({
      rating: "all",
      sort: "newest",
    });
  };

  return {
    reviews: filteredReviews,
    stats,
    filters,
    updateRating,
    updateSort,
    resetFilters,
  };
}
