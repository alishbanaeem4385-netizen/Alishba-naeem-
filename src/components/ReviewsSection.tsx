import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { REVIEWS } from '../data/products';

export const ReviewsSection: React.FC = () => {
  const average = (
    REVIEWS.reduce((sum, rev) => sum + rev.rating, 0) / REVIEWS.length
  ).toFixed(1);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs sm:text-sm font-medium text-espresso-muted mb-2">
            Community love
          </p>
          <h2
            id="reviews-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-espresso tracking-tight"
          >
            Customer Reviews
          </h2>
        </div>

        <div className="flex items-center gap-3 text-sm text-espresso">
          <div className="flex items-center gap-0.5" aria-label={`Rated ${average} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className="w-4 h-4 text-hot-pink fill-hot-pink"
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="font-semibold tabular-nums">{average} average</span>
          <span aria-hidden="true" className="text-espresso/30">·</span>
          <span className="text-espresso-muted">Sample reviews</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {REVIEWS.map((review, idx) => (
          <motion.article
            key={review.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col rounded-2xl bg-cream-soft border border-espresso/8 p-6 shadow-[0_6px_20px_rgba(26,18,22,0.04)]"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div
                className="flex items-center gap-0.5"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    className={`w-4 h-4 ${
                      n <= review.rating
                        ? 'text-hot-pink fill-hot-pink'
                        : 'text-chrome-dark fill-chrome'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-xs text-espresso-muted tabular-nums">{review.date}</span>
            </div>

            <h3 className="font-display text-lg font-semibold text-espresso mb-2 leading-snug">
              {review.title}
            </h3>

            <p className="text-sm text-espresso-muted leading-relaxed flex-1 mb-5">
              “{review.quote}”
            </p>

            <div className="pt-4 border-t border-espresso/8 flex items-center justify-between gap-2 text-xs">
              <div>
                <p className="font-semibold text-espresso">{review.author}</p>
                <p className="text-espresso-muted">{review.location}</p>
              </div>
              <span className="text-espresso-muted text-right truncate max-w-[140px]">
                {review.productName}
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
