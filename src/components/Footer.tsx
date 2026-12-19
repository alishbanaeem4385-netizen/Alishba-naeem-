import React from 'react';
import { Instagram, Youtube, Mail, MapPin } from 'lucide-react';
import { CollectionKey } from '../data/products';

interface FooterProps {
  onSelectCollection: (collection: CollectionKey) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCollection }) => {
  return (
    <footer
      id="contact"
      className="bg-espresso text-cream pt-16 pb-10 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/12">
          {/* Brand Column */}
          <div>
            <a
              href="#top"
              className="font-display text-2xl font-bold tracking-tight text-white inline-block mb-3"
            >
              The Aesthetic Alley
            </a>
            <p className="text-sm text-cream/75 leading-relaxed max-w-xs mb-5">
              Modern press-on and acrylic nail sets designed in the USA for glossy, salon-grade wear
              in five minutes flat.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#contact"
                aria-label="Follow The Aesthetic Alley on Instagram"
                className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-white/10 text-cream hover:bg-hot-pink hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="Watch The Aesthetic Alley tutorials on YouTube"
                className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-white/10 text-cream hover:bg-hot-pink hover:text-white transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="Browse The Aesthetic Alley on TikTok"
                className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-white/10 text-cream hover:bg-hot-pink hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="Save The Aesthetic Alley boards on Pinterest"
                className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-white/10 text-cream hover:bg-hot-pink hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.02 2C6.49 2 2 6.49 2 12.02c0 4.24 2.64 7.86 6.36 9.31-.09-.79-.17-2.01.03-2.88.18-.78 1.18-4.99 1.18-4.99s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.42 0 .86-.55 2.15-.83 3.35-.24 1 .5 1.82 1.49 1.82 1.79 0 3.17-1.89 3.17-4.61 0-2.41-1.73-4.1-4.21-4.1-2.87 0-4.55 2.15-4.55 4.37 0 .87.33 1.79.75 2.3a.3.3 0 0 1 .07.29c-.08.31-.25 1-.28 1.14-.04.18-.14.22-.33.13-1.25-.58-2.03-2.41-2.03-3.88 0-3.16 2.29-6.06 6.62-6.06 3.47 0 6.17 2.48 6.17 5.79 0 3.45-2.18 6.23-5.2 6.23-1.02 0-1.97-.53-2.3-1.15l-.62 2.38c-.23.87-.84 1.97-1.25 2.64.94.29 1.94.45 2.98.45 5.53 0 10.02-4.49 10.02-10.02C22.04 6.49 17.55 2 12.02 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-wider text-white/65 mb-4">
              Shop Nail Sets
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/80">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCollection('french-tips')}
                  className="hover:text-hot-pink transition-colors cursor-pointer"
                >
                  French Tips Collection
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCollection('chrome-dreams')}
                  className="hover:text-hot-pink transition-colors cursor-pointer"
                >
                  Chrome Dreams Collection
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCollection('minimal-chic')}
                  className="hover:text-hot-pink transition-colors cursor-pointer"
                >
                  Minimal Chic Collection
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCollection('best-sellers')}
                  className="hover:text-hot-pink transition-colors cursor-pointer"
                >
                  Best Sellers Nail Sets
                </button>
              </li>
            </ul>
          </div>

          {/* Client Care Links */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-wider text-white/65 mb-4">
              Client Care
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/80">
              <li>
                <a href="#care-guide" className="hover:text-hot-pink transition-colors">
                  Nail Care &amp; Removal Guide
                </a>
              </li>
              <li>
                <a href="#sizing" className="hover:text-hot-pink transition-colors">
                  Press-On Sizing Chart
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-hot-pink transition-colors">
                  Customer Reviews
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-hot-pink transition-colors">
                  Shipping &amp; FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-wider text-white/65 mb-4">
              Contact Studio
            </h3>
            <ul className="space-y-3 text-sm text-cream/80">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-hot-pink shrink-0 mt-0.5" aria-hidden="true" />
                <span>hello@theaestheticalley.example</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-lilac shrink-0 mt-0.5" aria-hidden="true" />
                <span>Los Angeles, California · Ships across all 50 US states</span>
              </li>
            </ul>
            <p className="mt-5 text-xs text-cream/65">
              All prices listed in United States Dollars (USD $).
            </p>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-cream/65">
          <p>© {new Date().getFullYear()} The Aesthetic Alley. All rights reserved.</p>
          <p className="font-medium text-cream/85">
            Demo store: products and prices are sample data.
          </p>
        </div>
      </div>
    </footer>
  );
};
