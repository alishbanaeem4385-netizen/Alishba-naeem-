import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { CARE_GUIDES, CareGuideArticle } from '../data/products';

export const CareGuideSection: React.FC = () => {
  const [activeGuide, setActiveGuide] = useState<CareGuideArticle | null>(null);

  useEffect(() => {
    if (!activeGuide) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveGuide(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeGuide]);

  return (
    <section
      id="care-guide"
      aria-labelledby="care-guide-heading"
      className="bg-cream-soft border-y border-espresso/8 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs sm:text-sm font-medium text-espresso-muted mb-2">
              The Care Journal
            </p>
            <h2
              id="care-guide-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-espresso tracking-tight"
            >
              Nail Care Guide
            </h2>
          </div>
          <p className="text-sm text-espresso-muted max-w-md">
            Short, salon-tested routines for seamless application, safe removal, and lasting chrome shine.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CARE_GUIDES.map((guide, idx) => (
            <motion.article
              key={guide.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col rounded-2xl bg-cream border border-espresso/8 overflow-hidden shadow-[0_6px_20px_rgba(26,18,22,0.04)] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(26,18,22,0.08)] transition-all duration-200"
            >
              <button
                type="button"
                onClick={() => setActiveGuide(guide)}
                aria-label={`Read guide: ${guide.title}`}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-chrome cursor-pointer"
              >
                <img
                  src={guide.image}
                  alt={guide.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover editorial-purple-img transition-transform duration-500 ease-out group-hover:scale-105"
                  style={{ objectPosition: guide.objectPosition ?? 'center center' }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 editorial-purple-wash"
                />
              </button>

              <div className="p-5 flex flex-col flex-1">
                <p className="text-xs text-espresso-muted mb-2">
                  {guide.category} · {guide.readTime}
                </p>
                <h3 className="font-display text-lg font-semibold text-espresso leading-snug mb-2">
                  <button
                    type="button"
                    onClick={() => setActiveGuide(guide)}
                    className="text-left hover:text-hot-pink-dark transition-colors cursor-pointer"
                  >
                    {guide.title}
                  </button>
                </h3>
                <p className="text-sm text-espresso-muted leading-relaxed mb-5 flex-1">
                  {guide.summary}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveGuide(guide)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-espresso group-hover:text-hot-pink-dark transition-colors mt-auto cursor-pointer w-fit"
                >
                  <span>Read {guide.title.toLowerCase()}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="guide-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveGuide(null)}
              className="absolute inset-0 bg-espresso/55 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-cream shadow-2xl border border-white/60"
            >
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                aria-label="Close nail care guide article"
                className="absolute top-4 right-4 z-20 inline-flex items-center justify-center h-10 w-10 rounded-full bg-white/90 text-espresso hover:bg-espresso hover:text-cream transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-chrome">
                <img
                  src={activeGuide.image}
                  alt={activeGuide.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover editorial-purple-img"
                  style={{ objectPosition: activeGuide.objectPosition ?? 'center center' }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 editorial-purple-wash"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <p className="text-xs font-medium text-espresso-muted mb-2">
                    {activeGuide.category} · {activeGuide.readTime}
                  </p>
                  <h3
                    id="guide-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold text-espresso"
                  >
                    {activeGuide.title}
                  </h3>
                  <p className="text-sm text-espresso-muted mt-2 leading-relaxed">
                    {activeGuide.summary}
                  </p>
                </div>

                <div className="space-y-4 border-t border-espresso/10 pt-5">
                  {activeGuide.steps.map((step) => (
                    <div key={step.heading}>
                      <h4 className="font-sans text-sm font-semibold text-espresso">
                        {step.heading}
                      </h4>
                      <p className="text-sm text-espresso-muted mt-1 leading-relaxed">
                        {step.body}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-lilac-soft/60 border border-lilac/30 p-4">
                  <p className="text-xs font-semibold text-espresso mb-1">Studio Pro Tip</p>
                  <p className="text-sm text-espresso/85 leading-relaxed">{activeGuide.proTip}</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
