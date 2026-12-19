import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, Truck, CheckCircle2 } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, Product } from '../data/products';
import { NailArtPreview } from './NailArtPreview';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onBrowseShop: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBrowseShop,
}) => {
  const [orderConfirmed, setOrderConfirmed] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const subtotal = items.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingFee = subtotal === 0 || qualifiesForFreeShipping ? 0 : 4.95;
  const estimatedTotal = subtotal + shippingFee;

  const handleCheckout = () => {
    const orderNum = `AA-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderConfirmed(orderNum);
    onClearCart();
  };

  const handleCloseDrawer = () => {
    setOrderConfirmed(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseDrawer}
            className="absolute inset-0 bg-espresso/45 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md h-full bg-cream shadow-2xl flex flex-col border-l border-espresso/10"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-espresso/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-espresso" strokeWidth={1.8} />
                <h2 id="cart-drawer-title" className="font-display text-2xl font-bold text-espresso">
                  Your Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={handleCloseDrawer}
                aria-label="Close shopping bag"
                className="inline-flex items-center justify-center h-10 w-10 rounded-full hover:bg-chrome/70 text-espresso transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free US shipping over $50 progress bar */}
            {!orderConfirmed && (
              <div className="px-6 py-4 bg-gradient-to-r from-[#EFEBF7] to-chrome/55 border-b border-espresso/8">
                <div className="flex items-center gap-2 text-xs font-medium text-espresso mb-2.5">
                  <Truck className="w-4 h-4 text-hot-pink-dark shrink-0" aria-hidden="true" />
                  {qualifiesForFreeShipping ? (
                    <span>Unlocked: Free US shipping on this order</span>
                  ) : (
                    <span>
                      Add <strong className="tabular-nums">${remaining.toFixed(2)}</strong> more for free US shipping over $50
                    </span>
                  )}
                </div>
                <div
                  className="h-2 w-full rounded-full bg-white/90 overflow-hidden border border-espresso/8"
                  role="progressbar"
                  aria-valuenow={Math.round(progressPct)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Free US shipping progress"
                >
                  <motion.div
                    initial={false}
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className={`h-full rounded-full ${
                      qualifiesForFreeShipping
                        ? 'bg-gradient-to-r from-hot-pink to-lilac'
                        : 'bg-hot-pink'
                    }`}
                  />
                </div>
              </div>
            )}

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {orderConfirmed ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-8">
                  <div className="h-14 w-14 rounded-full bg-lilac-soft flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-7 h-7 text-hot-pink-dark" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-espresso mb-2">
                    Demo Order Confirmed
                  </h3>
                  <p className="text-sm text-espresso-muted mb-1 tabular-nums">
                    Confirmation #{orderConfirmed}
                  </p>
                  <p className="text-sm text-espresso-muted max-w-xs leading-relaxed mb-6">
                    This is a sample storefront checkout preview—no real payment was charged.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      handleCloseDrawer();
                      onBrowseShop();
                    }}
                    className="inline-flex items-center justify-center rounded-full bg-espresso px-6 py-3 text-xs font-semibold text-cream hover:bg-hot-pink transition-colors cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <div className="h-14 w-14 rounded-full chrome-surface flex items-center justify-center mb-4 border border-chrome-dark/50">
                    <ShoppingBag className="w-6 h-6 text-espresso-muted" strokeWidth={1.6} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-espresso mb-2">
                    Your bag is empty
                  </h3>
                  <p className="text-sm text-espresso-muted max-w-xs mb-6 leading-relaxed">
                    Add your favorite French tips, chrome sets, or velvet cat-eye finishes to get started.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBrowseShop();
                    }}
                    className="inline-flex items-center justify-center rounded-full bg-hot-pink px-6 py-3 text-xs font-semibold text-white hover:bg-hot-pink-dark transition-colors cursor-pointer"
                  >
                    Explore the Nail Bar
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-espresso/10">
                  {items.map(({ product, quantity }) => (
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
                            ${(product.price * quantity).toFixed(2)}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center rounded-full border border-chrome-dark bg-cream-soft">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, -1)}
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="h-8 w-8 inline-flex items-center justify-center text-espresso hover:text-hot-pink-dark transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span
                              className="w-7 text-center text-xs font-semibold text-espresso tabular-nums"
                              aria-live="polite"
                            >
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, 1)}
                              aria-label={`Increase quantity of ${product.name}`}
                              className="h-8 w-8 inline-flex items-center justify-center text-espresso hover:text-hot-pink-dark transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(product.id)}
                            aria-label={`Remove ${product.name} from bag`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-espresso-muted hover:text-hot-pink-dark transition-colors cursor-pointer"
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

            {/* Footer totals */}
            {items.length > 0 && !orderConfirmed && (
              <div className="px-6 py-5 border-t border-espresso/10 bg-cream-soft space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-espresso-muted">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-medium text-espresso">
                      ${subtotal.toFixed(2)} USD
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-espresso-muted">
                    <span>US Shipping</span>
                    <span className="tabular-nums font-medium text-espresso">
                      {qualifiesForFreeShipping ? 'Free' : `$${shippingFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-espresso/10 text-base font-semibold text-espresso">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">${estimatedTotal.toFixed(2)} USD</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full h-12 rounded-full bg-hot-pink text-white text-sm font-semibold shadow-[0_8px_22px_rgba(124,82,181,0.28)] hover:bg-hot-pink-dark transition-colors cursor-pointer"
                >
                  Checkout · Demo Order
                </button>
                <p className="text-[11px] text-center text-espresso-muted">
                  Demo store checkout preview · All prices in USD
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
