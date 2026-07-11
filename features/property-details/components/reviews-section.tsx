"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { usePropertiesReviews } from "@/hooks/usePropertiesQuery";


interface ReviewsSectionProps {
  id: string;
  rating: number;
  reviewCount: number;
}

function RatingBar({ stars, count, total }: { stars: number; count: number; total: number }) {
  const percentage = total > 0 ? (count / total) * 100 : 0;
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="w-3 text-muted-foreground">{stars}</span>
      <Star className="h-3 w-3 fill-accent text-accent" />
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-accent transition-all duration-300" style={{ width: `${percentage}%` }} />
      </div>
      <span className="w-8 text-right text-muted-foreground">{count}</span>
    </div>
  );
}

export function ReviewsSection({ id, rating, reviewCount }: ReviewsSectionProps) {
  const { data: reviews = [] } = usePropertiesReviews(id);
  
  const distribution = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: reviews.filter((r) => Math.round(r.rating) === stars).length,
  }));

  return (
    <section aria-labelledby="reviews-title" className="space-y-8">
      <h2 id="reviews-title" className="text-xl font-bold text-foreground">Ulasan Tamu</h2>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="space-y-4">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-foreground">{rating}</span>
            <div className="flex items-center gap-1 text-accent">
              <Star className="h-5 w-5 fill-current" />
              <span className="text-sm font-medium text-muted-foreground">
                ({reviewCount} ulasan)
              </span>
            </div>
          </div>
          <div className="space-y-2">
            {distribution.map((d) => (
              <RatingBar key={d.stars} stars={d.stars} count={d.count} total={reviews.length} />
            ))}
          </div>
        </div>

        <div className="space-y-6 md:col-span-2">
          {reviews.length === 0 ? (
            <p className="text-sm text-muted-foreground">Belum ada ulasan untuk properti ini.</p>
          ) : (
            reviews.map((review) => (
              <article key={review.id} className="border-b border-border pb-6 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 overflow-hidden rounded-full bg-muted">
                    <Image src={review.avatar} alt={review.author} fill className="object-cover" sizes="40px" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">{review.author}</p>
                    <p className="text-xs text-muted-foreground">
                      {format(new Date(review.date), "d MMMM yyyy", { locale: localeId })}
                    </p>
                  </div>
                  <div className="ml-auto flex items-center gap-1 text-sm font-semibold text-accent">
                    <Star className="h-4 w-4 fill-current" />
                    {review.rating}
                  </div>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{review.comment}</p>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
