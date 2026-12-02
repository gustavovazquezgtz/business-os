import type { Review } from "@/domain/types";

export interface ReviewSummary {
  totalCount: number;
  averageRating: number;
  ratingDistribution: { rating: 1 | 2 | 3 | 4 | 5; count: number; pct: number }[];
  sourceBreakdown: { source: Review["source"]; count: number; averageRating: number }[];
  branchRatings: { branchName: string; count: number; averageRating: number }[];
  positiveCount: number; // rating >= 4
  negativeCount: number; // rating <= 2
  respondedCount: number;
}

function average(reviews: Review[]): number {
  if (!reviews.length) return 0;
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
}

export function summarizeReviews(reviews: Review[]): ReviewSummary {
  const totalCount = reviews.length;
  const averageRating = average(reviews);

  const ratingDistribution = ([5, 4, 3, 2, 1] as const).map((rating) => {
    const count = reviews.filter((r) => r.rating === rating).length;
    return { rating, count, pct: totalCount ? Math.round((count / totalCount) * 100) : 0 };
  });

  const sources = Array.from(new Set(reviews.map((r) => r.source)));
  const sourceBreakdown = sources
    .map((source) => {
      const inSource = reviews.filter((r) => r.source === source);
      return { source, count: inSource.length, averageRating: average(inSource) };
    })
    .sort((a, b) => b.count - a.count);

  const branchNames = Array.from(new Set(reviews.map((r) => r.branchName)));
  const branchRatings = branchNames
    .map((branchName) => {
      const inBranch = reviews.filter((r) => r.branchName === branchName);
      return { branchName, count: inBranch.length, averageRating: average(inBranch) };
    })
    .sort((a, b) => b.averageRating - a.averageRating);

  return {
    totalCount,
    averageRating,
    ratingDistribution,
    sourceBreakdown,
    branchRatings,
    positiveCount: reviews.filter((r) => r.rating >= 4).length,
    negativeCount: reviews.filter((r) => r.rating <= 2).length,
    respondedCount: reviews.filter((r) => !!r.ownerResponse).length,
  };
}

export function recentReviews(reviews: Review[], count = 8): Review[] {
  return [...reviews].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, count);
}

export function bestReviews(reviews: Review[], count = 5): Review[] {
  return [...reviews]
    .filter((r) => r.rating >= 5)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, count);
}

export function worstReviews(reviews: Review[], count = 5): Review[] {
  return [...reviews]
    .filter((r) => r.rating <= 2)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, count);
}
