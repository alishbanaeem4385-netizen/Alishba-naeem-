import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Heart, Star, ShoppingBag, Check } from 'lucide-react';
import { Product } from '../data/products';
import { NailArtPreview } from './NailArtPreview';

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product) => void;
  justAdded: boolean;
}

export const ProductQuickView: React.FC<ProductQuickViewProps> = ({
  product,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  justAdded,
}) => {
  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quickview-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-espresso/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-cream shadow-2xl border border-white/60 grid grid-cols-1 md:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product preview"
              className="absolute top-3.5 right-3.5 z-20 inline-flex items-center justify-center h-10 w-10 rounded-full bg-white/90 text-espresso hover:bg-espresso hover:text-cream transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[420px] bg-chrome overflow-hidden">
              <NailArtPreview
                image={product.image}
                studioFinish={product.studioFinish}
                shape={product.shape}
                name={product.name}
                alt={product.imageAlt}
                objectPosition={product.objectPosition}
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-espresso-muted capitalize mb-2">
                  {product.primaryCollectionLabel} · {product.finish}
                </p>

                <h3
                  id="quickview-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-espresso leading-tight mb-2"
                >
                  {product.name}
                </h3>

                <div className="flex items-center gap-3 mb-5">
                  <p className="text-xl font-semibold text-espresso tabular-nums">
                    ${product.price.toFixed(2)} USD
                  </p>
                  <span aria-hidden="true" className="text-espresso/30">·</span>
                  <span className="inline-flex items-center gap-1 text-sm text-espresso tabular-nums">
                    <Star className="w-4 h-4 text-hot-pink fill-hot-pink" aria-hidden="true" />
                    {product.rating.toFixed(1)}
                    <span className="text-espresso-muted text-xs">({product.reviewCount})</span>
                  </span>
                </div>

                <p className="text-sm text-espresso-muted leading-relaxed mb-6">
                  {product.fullDescription}
                </p>

                <dl className="grid grid-cols-2 gap-y-3 gap-x-4 text-xs border-t border-espresso/10 pt-4">
                  <div>
                    <dt className="text-espresso-muted">Shape</dt>
                    <dd className="font-semibold text-espresso capitalize mt-0.5">{product.shape}</dd>
                  </div>
                  <div>
                    <dt className="text-espresso-muted">Length</dt>
                    <dd className="font-semibold text-espresso mt-0.5">{product.length}</dd>
                  </div>
                  <div>
                    <dt className="text-espresso-muted">Pieces Included</dt>
                    <dd className="font-semibold text-espresso mt-0.5">24 tips (12 sizes)</dd>
                  </div>
                  <div>
                    <dt className="text-espresso-muted">Kit Extras</dt>
                    <dd className="font-semibold text-espresso mt-0.5">Glue, tabs, file, stick</dd>
                  </div>
                </dl>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onAddToCart(product)}
                  className={`flex-1 inline-flex items-center justify-center gap-2 h-12 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                    justAdded
                      ? 'bg-lilac text-espresso'
                      : 'bg-hot-pink text-white hover:bg-hot-pink-dark'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Bag · ${product.price.toFixed(2)}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                  aria-pressed={isWishlisted}
                  className={`inline-flex items-center justify-center h-12 w-12 rounded-full border transition-colors cursor-pointer shrink-0 ${
                    isWishlisted
                      ? 'bg-lilac-soft border-lilac text-hot-pink-dark'
                      : 'border-chrome-dark text-espresso hover:border-espresso/50'
                  }`}
                >
                  <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
