import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';

interface HeroProps {
  onShopNow: () => void;
  onViewCollections: () => void;
}

const HIGHLIGHTS = [
  { label: 'Up to 14-day wear', detail: 'Salon-grade gel-acrylic bond' },
  { label: '24 tips per box', detail: '12 inclusive sizes in every kit' },
  { label: 'Reusable 2 to 3x', detail: 'Soak-free gentle oil removal' },
  { label: 'Free US shipping', detail: 'Automatic on orders over $50' },
];

export const Hero: React.FC<HeroProps> = ({ onShopNow, onViewCollections }) => {
  return (
    <section
      id="top"
      aria-label="Featured collection"
      className="relative overflow-hidden bg-gradient-to-br from-cream via-[#F2EEF6] to-chrome/70"
    >
      {/* Soft ambient radial gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-lilac/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-chrome-dark/35 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center text-left"
          >
            <p className="text-xs sm:text-sm font-medium text-espresso-muted mb-4">
              Reusable press-on &amp; acrylic nail studio · Designed for the USA
            </p>

            <h1 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.06] tracking-tight text-espresso mb-5">
              Your Nails.
              <br />
              <span className="italic font-semibold text-hot-pink-dark">Your Aesthetic.</span>
            </h1>

            <p className="text-base sm:text-lg text-espresso-muted leading-relaxed max-w-xl mb-8">
              Salon-sculpted French tips, liquid mirror chrome, and velvet cat-eye sets crafted for
              five-minute application and up to two weeks of chip-free shine—without the chair wait.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onShopNow}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-hot-pink px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(124,82,181,0.28)] hover:bg-hot-pink-dark transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onViewCollections}
                className="inline-flex items-center justify-center rounded-full chrome-surface border border-chrome-dark/80 px-7 py-3.5 text-sm font-semibold text-espresso hover:border-espresso/40 transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                View Collections
              </button>
            </div>
          </motion.div>

          {/* Editorial Hero Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:min-h-[460px] lg:h-full rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(26,18,22,0.12)] border border-white/80 bg-chrome">
              <img
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center editorial-purple-img"
              />
              {/* Subtle purple-grey color wash */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 editorial-purple-wash"
              />
              {/* Subtle measured scrim at bottom for caption contrast */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-espresso/60 via-espresso/15 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
                <div>
                  <p className="text-xs font-medium text-white/90">Featured Set</p>
                  <p className="font-display text-lg sm:text-xl font-semibold leading-tight">
                    Lilac Haze
                  </p>
                </div>
                <p className="text-sm font-semibold tabular-nums whitespace-nowrap">
                  From $20 USD
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width calm highlight strip below hero split */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-6 border-t border-espresso/10 pt-7">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label} className="text-left">
              <p className="text-sm font-semibold text-espresso">{item.label}</p>
              <p className="text-xs sm:text-[13px] text-espresso-muted mt-0.5">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
