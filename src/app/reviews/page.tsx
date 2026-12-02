import { Star, MessageSquareReply } from "lucide-react";
import { resolveCompanyId } from "@/lib/companyParam";
import { resolveLocale } from "@/lib/i18n/locale";
import { getDict } from "@/lib/i18n/dictionary";
import { repository } from "@/data/repository";
import { summarizeReviews, bestReviews, worstReviews } from "@/services/reviews";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { Review } from "@/domain/types";
import { cn } from "@/lib/cn";

function Stars({ rating, size = 13 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={i <= rating ? "fill-warning text-warning" : "text-text-tertiary/30"}
        />
      ))}
    </div>
  );
}

function sourceTone(source: Review["source"]) {
  switch (source) {
    case "Google":
      return "accent" as const;
    case "TripAdvisor":
      return "positive" as const;
    case "Yelp":
      return "critical" as const;
    default:
      return "neutral" as const;
  }
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-4 mb-2">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-semibold text-text-primary">{review.authorName}</span>
            <Badge tone={sourceTone(review.source)}>{review.source}</Badge>
          </div>
          <div className="flex items-center gap-2 text-xs text-text-tertiary">
            <span>{review.branchName}</span>
            <span>·</span>
            <span>{review.date}</span>
          </div>
        </div>
        <Stars rating={review.rating} />
      </div>
      <p className="text-sm text-text-secondary leading-relaxed">{review.text}</p>
      {review.ownerResponse && (
        <div className="mt-3 pt-3 border-t border-panel-border flex gap-2">
          <MessageSquareReply size={14} className="text-accent shrink-0 mt-0.5" />
          <p className="text-xs text-text-secondary leading-relaxed italic">{review.ownerResponse}</p>
        </div>
      )}
    </Card>
  );
}

export default async function ReviewsPage({ searchParams }: { searchParams: Promise<{ [k: string]: string | string[] | undefined }> }) {
  const companyId = await resolveCompanyId(searchParams);
  const lang = await resolveLocale(searchParams);
  const t = getDict(lang);
  const company = repository.company(companyId);
  const reviews = repository.reviews(companyId);
  const summary = summarizeReviews(reviews);
  const respondedPct = summary.totalCount ? Math.round((summary.respondedCount / summary.totalCount) * 100) : 0;
  const all = [...reviews].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary tracking-tight">{t.reviews.title}</h1>
        <p className="text-sm text-text-tertiary mt-1">{t.reviews.subtitle(company.name)}</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <div className="text-xs text-text-tertiary mb-1.5">{t.reviews.averageRating}</div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-semibold text-text-primary">{summary.averageRating.toFixed(1)}</span>
            <Stars rating={Math.round(summary.averageRating)} size={15} />
          </div>
        </Card>
        <Card>
          <div className="text-xs text-text-tertiary mb-1.5">{t.reviews.totalReviews}</div>
          <div className="text-2xl font-semibold text-text-primary">{summary.totalCount}</div>
        </Card>
        <Card>
          <div className="text-xs text-text-tertiary mb-1.5">{t.reviews.positiveReviews}</div>
          <div className="text-2xl font-semibold text-positive">{summary.positiveCount}</div>
        </Card>
        <Card>
          <div className="text-xs text-text-tertiary mb-1.5">{t.reviews.negativeReviews}</div>
          <div className="text-2xl font-semibold text-negative">{summary.negativeCount}</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-1">
          <CardHeader title={t.reviews.ratingDistribution} subtitle={t.reviews.respondedTo(respondedPct)} />
          <div className="space-y-2">
            {summary.ratingDistribution.map((r) => (
              <div key={r.rating} className="flex items-center gap-2.5 text-xs">
                <span className="w-3 text-text-secondary">{r.rating}</span>
                <Star size={11} className="fill-warning text-warning shrink-0" />
                <div className="flex-1 h-2 rounded-full bg-text-tertiary/10 overflow-hidden">
                  <div
                    className={cn("h-full rounded-full", r.rating >= 4 ? "bg-positive" : r.rating === 3 ? "bg-warning" : "bg-negative")}
                    style={{ width: `${r.pct}%` }}
                  />
                </div>
                <span className="w-16 text-right text-text-tertiary">
                  {r.count} · {r.pct}%
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader title={t.reviews.bySource} />
          <div className="space-y-2.5">
            {summary.sourceBreakdown.map((s) => (
              <div key={s.source} className="flex items-center justify-between gap-3 text-sm">
                <Badge tone={sourceTone(s.source)}>{s.source}</Badge>
                <div className="flex items-center gap-2">
                  <Stars rating={Math.round(s.averageRating)} size={12} />
                  <span className="text-text-secondary text-xs">{s.averageRating.toFixed(1)}</span>
                  <span className="text-text-tertiary text-xs">({s.count})</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader title={t.reviews.byBranch} />
          <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
            {summary.branchRatings.map((b) => (
              <div key={b.branchName} className="flex items-center justify-between gap-3 text-sm">
                <span className="text-text-secondary text-xs">{b.branchName}</span>
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "text-xs font-semibold",
                      b.averageRating >= 4.2 ? "text-positive" : b.averageRating >= 3.5 ? "text-warning" : "text-negative"
                    )}
                  >
                    {b.averageRating.toFixed(1)}
                  </span>
                  <span className="text-text-tertiary text-xs">({b.count})</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <h2 className="text-sm font-medium text-text-primary tracking-tight mb-3">{t.reviews.bestReviews}</h2>
          <div className="space-y-3">
            {bestReviews(reviews).map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-sm font-medium text-text-primary tracking-tight mb-3">{t.reviews.worstReviews}</h2>
          <div className="space-y-3">
            {worstReviews(reviews).map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-sm font-medium text-text-primary tracking-tight mb-3">{t.reviews.recentReviews}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {all.map((r) => (
            <ReviewCard key={r.id} review={r} />
          ))}
        </div>
      </div>
    </div>
  );
}
