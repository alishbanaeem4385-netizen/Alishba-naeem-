import React from 'react';
import { motion } from 'framer-motion';

export const StorySection: React.FC = () => {
  return (
    <section
      id="our-story"
      aria-labelledby="story-heading"
      className="relative overflow-hidden bg-espresso text-cream py-16 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-hot-pink/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-lilac/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs sm:text-sm font-medium text-cream/75 mb-3">
              Our Story
            </p>
            <h2
              id="story-heading"
              className="font-display text-3xl sm:text-4xl font-bold leading-tight text-cream mb-5"
            >
              Salon artistry, rebuilt for real schedules.
            </h2>
            <p className="text-sm sm:text-base text-cream/80 leading-relaxed mb-4">
              The Aesthetic Alley started with a simple frustration: wanting editorial micro-French
              lines, glazed chrome rubs, and rich magnetic cat-eye nails without booking a two-hour
              salon visit every fortnight.
            </p>
            <p className="text-sm sm:text-base text-cream/80 leading-relaxed">
              Every set is cast from flexible, cruelty-free gel-acrylic blends with tapered cuticle
              walls that lie completely flat against your natural nail—so they look freshly sculpted,
              feel weightless while you type, and come off cleanly when you are ready for your next mood.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6"
          >
            {[
              { value: '5 min', label: 'Prep & application time' },
              { value: '14 days', label: 'Average glue-on wear' },
              { value: '24 tips', label: 'Included across 12 sizes' },
              { value: '100%', label: 'Vegan & cruelty-free gel' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/12 bg-white/5 p-6 backdrop-blur-xs"
              >
                <p className="font-display text-3xl sm:text-4xl font-bold text-white tabular-nums">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-cream/75 mt-1.5">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
