import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Product } from '../data/products';
import { NailArtPreview } from './NailArtPreview';

interface WishlistDrawerProps {
  open: boolean;
  onClose: () => void;
  products: Product[];
  onRemoveWishlist: (productId: string) => void;
  onMoveToCart: (product: Product) => void;
  onBrowseShop: () => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  onClose,
  products,
  onRemoveWishlist,
  onMoveToCart,
  onBrowseShop,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wishlist-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-espresso/45 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md h-full bg-cream shadow-2xl flex flex-col border-l border-espresso/10"
          >
            <div className="px-6 py-5 border-b border-espresso/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Heart className="w-5 h-5 text-hot-pink-dark" strokeWidth={1.9} />
                <h2
                  id="wishlist-drawer-title"
                  className="font-display text-2xl font-bold text-espresso"
                >
                  Saved Sets
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close wishlist"
                className="inline-flex items-center justify-center h-10 w-10 rounded-full hover:bg-chrome/70 text-espresso transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {products.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <div className="h-14 w-14 rounded-full bg-lilac-soft flex items-center justify-center mb-4">
                    <Heart className="w-6 h-6 text-hot-pink-dark" strokeWidth={1.6} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-espresso mb-2">
                    No saved nail sets yet
                  </h3>
                  <p className="text-sm text-espresso-muted max-w-xs mb-6 leading-relaxed">
                    Tap the heart icon on any press-on set to curate your personal nail rotation.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBrowseShop();
                    }}
                    className="inline-flex items-center justify-center rounded-full bg-espresso px-6 py-3 text-xs font-semibold text-cream hover:bg-hot-pink transition-colors cursor-pointer"
                  >
                    Browse All Sets
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-espresso/10">
                  {products.map((product) => (
                    <li key={product.id} className="py-4 flex gap-4">
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-chrome shrink-0 border border-espresso/8">
                        <NailArtPreview
                          image={product.image}
                          studioFinish={product.studioFinish}
                          shape={product.shape}
                          name={product.name}
                          alt={product.imageAlt}
                          objectPosition={product.objectPosition}
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="font-display text-base font-semibold text-espresso truncate">
                              {product.name}
                            </h3>
                            <p className="text-xs text-espresso-muted capitalize">
                              {product.shape} · {product.length}
                            </p>
                          </div>
                          <p className="text-sm font-semibold text-espresso tabular-nums whitespace-nowrap">
                            ${product.price.toFixed(2)}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 mt-3">
                          <button
                            type="button"
                            onClick={() => onMoveToCart(product)}
                            className="inline-flex items-center justify-center gap-1.5 h-8 px-3.5 rounded-full bg-espresso text-cream text-xs font-semibold hover:bg-hot-pink transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <ShoppingBag className="w-3 h-3" />
                            <span>Move to Bag</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveWishlist(product.id)}
                            aria-label={`Remove ${product.name} from saved sets`}
                            className="inline-flex items-center gap-1 text-xs text-espresso-muted hover:text-hot-pink-dark transition-colors px-2 py-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
