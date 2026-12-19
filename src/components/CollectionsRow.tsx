import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS, CollectionKey } from '../data/products';

interface CollectionsRowProps {
  onSelectCollection: (collection: CollectionKey) => void;
}

export const CollectionsRow: React.FC<CollectionsRowProps> = ({ onSelectCollection }) => {
  return (
    <section
      id="collections"
      aria-labelledby="collections-heading"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs sm:text-sm font-medium text-espresso-muted mb-2">
            Curated aesthetics
          </p>
          <h2
            id="collections-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-espresso tracking-tight"
          >
            Shop by Collection
          </h2>
        </div>
        <p className="text-sm text-espresso-muted max-w-md">
          Four signature finishes designed to rotate from morning espresso runs to Saturday night plans.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
        {COLLECTIONS.map((col, idx) => (
          <motion.button
            key={col.key}
            type="button"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onSelectCollection(col.key)}
            aria-label={col.linkLabel}
            className="group relative flex flex-col text-left rounded-3xl overflow-hidden bg-cream-soft/95 border border-espresso/6 shadow-[0_8px_28px_rgba(43,35,53,0.045)] hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(43,35,53,0.1)] transition-all duration-300 cursor-pointer"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-chrome">
              <img
                src={col.image}
                alt={col.imageAlt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover editorial-purple-img transition-transform duration-500 ease-out group-hover:scale-105"
                style={{ objectPosition: col.objectPosition ?? 'center center' }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 editorial-purple-wash"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-espresso/12 to-transparent"
              />
              <span className="absolute bottom-3 left-4 text-xs font-medium text-white/90 tabular-nums">
                {col.count} designs
              </span>
            </div>

            <div className="p-5 flex flex-col flex-1 justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-semibold text-espresso group-hover:text-hot-pink-dark transition-colors">
                  {col.title}
                </h3>
                <p className="text-sm text-espresso-muted mt-1 leading-relaxed">
                  {col.subtitle}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-espresso group-hover:text-hot-pink-dark transition-colors pt-1">
                <span>Browse {col.title}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
};
