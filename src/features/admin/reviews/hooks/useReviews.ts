
"use client";

import { useMemo, useState } from "react";

import { mockReviews } from "../data/mockReviews";
import { mockPersonReviews } from "../data/mockPersonRewiews";
import type {
  Review,
  ReviewStatusFilter,
  ReviewSortOption,
  ReviewTypeFilter,
} from "../types/review.types";

export default function useReviews() {
 const [reviews, setReviews] = useState<Review[]>([
  ...mockReviews,
  ...mockPersonReviews,
]);
const [typeFilter, setTypeFilter] = useState<ReviewTypeFilter>("all");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<ReviewStatusFilter>("all");

  const [ratingFilter, setRatingFilter] = useState("all");

  const [sortBy, setSortBy] =
    useState<ReviewSortOption>("newest");

  const [selectedReview, setSelectedReview] =
    useState<Review | null>(null);

  const filteredReviews = useMemo(() => {
    const result = reviews.filter((review) => {
      const query = search.trim().toLowerCase();

const matchesSearch =
  !query ||
  review.studentName.toLowerCase().includes(query) ||
  review.studentNumber.includes(query) ||
  review.roomNumber.includes(query) ||
  (review.type === "person" &&
    (review.targetStudentName.toLowerCase().includes(query) ||
      review.targetStudentNumber.includes(query)));
      const matchesStatus =
        statusFilter === "all" ||
        review.status === statusFilter;

      const matchesRating =
        ratingFilter === "all" ||
        review.rating === Number(ratingFilter);
const matchesType =
  typeFilter === "all" || review.type === typeFilter;
return matchesSearch && matchesStatus && matchesRating && matchesType;
    });

    return result.sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return a.createdAt.localeCompare(b.createdAt);

        case "highest":
          return b.rating - a.rating;

        case "lowest":
          return a.rating - b.rating;

        default:
          return b.createdAt.localeCompare(a.createdAt);
      }
    });
  }, [reviews, search, statusFilter, ratingFilter,typeFilter, sortBy]);

  const stats = useMemo(() => {
    const total = reviews.length;

    const average =
      total === 0
        ? 0
        : reviews.reduce((sum, item) => sum + item.rating, 0) /
          total;

    return {
      total,
      average: Number(average.toFixed(1)),
      published: reviews.filter(
        (item) => item.status === "published",
      ).length,
      pending: reviews.filter(
        (item) => item.status === "pending",
      ).length,
      hidden: reviews.filter(
        (item) => item.status === "hidden",
      ).length,
    };
  }, [reviews]);

  function updateReviewStatus(
    id: number,
    status: Review["status"],
  ) {
    setReviews((previous) =>
      previous.map((review) =>
        review.id === id ? { ...review, status } : review,
      ),
    );

    setSelectedReview((previous) =>
      previous?.id === id
        ? { ...previous, status }
        : previous,
    );
  }

  return {
    reviews,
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
  };
}
