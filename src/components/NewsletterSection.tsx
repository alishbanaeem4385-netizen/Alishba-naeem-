import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section
      aria-labelledby="dispatch-heading"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
    >
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#F2EEF7] via-cream to-chrome/80 p-8 sm:p-12 lg:p-16 border border-chrome-dark/50 shadow-[0_18px_48px_rgba(43,35,53,0.06)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-lilac/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-lilac/25 blur-3xl"
        />

        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <p className="text-xs sm:text-sm font-medium text-espresso-muted mb-2.5">
            First dibs on limited drops &amp; nail care notes
          </p>
          <h2
            id="dispatch-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-espresso tracking-tight mb-3"
          >
            The Alley Dispatch
          </h2>
          <p className="text-sm sm:text-base text-espresso-muted leading-relaxed mb-8">
            Join the list for <strong className="text-espresso">10% off your first set</strong>,
            early access to chrome colorways, and seasonal shade lookbooks.
          </p>

          {submitted ? (
            <div
              role="status"
              aria-live="polite"
              className="inline-flex flex-col sm:flex-row items-center gap-3 rounded-2xl bg-white/90 border border-lilac/50 px-6 py-4 text-sm text-espresso shadow-sm"
            >
              <span className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-lilac text-espresso shrink-0">
                <Check className="w-4 h-4" />
              </span>
              <span>
                You are in. Use sample code <strong className="font-semibold">ALLEY10</strong> for 10% off your next order.
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="max-w-lg mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="dispatch-email" className="sr-only">
                  Email address for The Alley Dispatch
                </label>
                <input
                  id="dispatch-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your email address"
                  autoComplete="email"
                  className="flex-1 h-12 rounded-full bg-white/95 border border-chrome-dark px-5 text-sm text-espresso placeholder:text-espresso-muted/70 focus:border-hot-pink transition-colors"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-hot-pink text-white text-sm font-semibold shadow-[0_8px_22px_rgba(124,82,181,0.28)] hover:bg-hot-pink-dark transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Get 10% Off</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {error && (
                <p role="alert" className="text-xs font-medium text-hot-pink-dark mt-2.5 text-left sm:text-center">
                  {error}
                </p>
              )}
              <p className="text-xs text-espresso-muted mt-3">
                No spam, ever. Unsubscribe in one click.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
