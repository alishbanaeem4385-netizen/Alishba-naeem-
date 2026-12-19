import React, { useState, useEffect, useCallback } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { CollectionKey, PRODUCTS, Product } from './data/products';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CollectionsRow } from './components/CollectionsRow';
import { ProductGrid, PriceFilter, SortOption } from './components/ProductGrid';
import { ProductQuickView } from './components/ProductQuickView';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CareGuideSection } from './components/CareGuideSection';
import { SizingChartSection } from './components/SizingChartSection';
import { StorySection } from './components/StorySection';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { NewsletterSection } from './components/NewsletterSection';
import { Footer } from './components/Footer';

const CART_STORAGE_KEY = 'aesthetic_alley_cart_v1';
const WISHLIST_STORAGE_KEY = 'aesthetic_alley_wishlist_v1';

interface StoredCartEntry {
  productId: string;
  quantity: number;
}

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredCartEntry[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.productId);
        if (!product || !Number.isFinite(entry.quantity) || entry.quantity <= 0) return null;
        return { product, quantity: Math.floor(entry.quantity) };
      })
      .filter((x): x is CartItem => x !== null);
  } catch {
    return [];
  }
}

function loadInitialWishlist(): string[] {
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === 'string' && PRODUCTS.some((p) => p.id === id));
  } catch {
    return [];
  }
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [wishlistIds, setWishlistIds] = useState<string[]>(loadInitialWishlist);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedCollection, setSelectedCollection] = useState<'all' | CollectionKey>('all');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const payload: StoredCartEntry[] = cartItems.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === message ? null : curr));
    }, 2400);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectCollection = useCallback(
    (collection: CollectionKey) => {
      setSelectedCollection(collection);
      setPriceFilter('all');
      scrollToSection('shop');
    },
    [scrollToSection]
  );

  const handleAddToCart = useCallback(
    (product: Product) => {
      setCartItems((prev) => {
        const existing = prev.find((entry) => entry.product.id === product.id);
        if (existing) {
          return prev.map((entry) =>
            entry.product.id === product.id
              ? { ...entry, quantity: entry.quantity + 1 }
              : entry
          );
        }
        return [...prev, { product, quantity: 1 }];
      });

      setRecentlyAddedId(product.id);
      window.setTimeout(() => {
        setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
      }, 1200);

      showToast(`Added ${product.name} to your bag`);
    },
    [showToast]
  );

  const handleUpdateQuantity = useCallback((productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const handleRemoveCartItem = useCallback((productId: string) => {
    setCartItems((prev) => prev.filter((entry) => entry.product.id !== productId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleToggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        if (product) {
          showToast(
            exists
              ? `Removed ${product.name} from wishlist`
              : `Saved ${product.name} to wishlist`
          );
        }
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const handleMoveWishlistToCart = useCallback(
    (product: Product) => {
      handleAddToCart(product);
      setWishlistIds((prev) => prev.filter((id) => id !== product.id));
      setWishlistOpen(false);
      setCartOpen(true);
    },
    [handleAddToCart]
  );

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-cream text-espresso selection:bg-hot-pink/20 selection:text-espresso">
        <a
          href="#shop"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-espresso focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-cream"
        >
          Skip to nail products
        </a>

        <Header
          cartCount={cartCount}
          wishlistCount={wishlistIds.length}
          onOpenCart={() => setCartOpen(true)}
          onOpenWishlist={() => setWishlistOpen(true)}
        />

        <main className="flex-1">
          <Hero
            onShopNow={() => scrollToSection('shop')}
            onViewCollections={() => scrollToSection('collections')}
          />

          <CollectionsRow onSelectCollection={handleSelectCollection} />

          <ProductGrid
            products={PRODUCTS}
            selectedCollection={selectedCollection}
            onCollectionChange={setSelectedCollection}
            priceFilter={priceFilter}
            onPriceFilterChange={setPriceFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            recentlyAddedId={recentlyAddedId}
            onQuickView={setQuickViewProduct}
          />

          <CareGuideSection />

          <SizingChartSection />

          <StorySection />

          <ReviewsSection />

          <FaqSection />

          <NewsletterSection />
        </main>

        <Footer onSelectCollection={handleSelectCollection} />

        {/* Drawers & Quick View Modal */}
        <CartDrawer
          open={cartOpen}
          onClose={() => setCartOpen(false)}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveCartItem}
          onClearCart={handleClearCart}
          onBrowseShop={() => scrollToSection('shop')}
        />

        <WishlistDrawer
          open={wishlistOpen}
          onClose={() => setWishlistOpen(false)}
          products={wishlistProducts}
          onRemoveWishlist={handleToggleWishlist}
          onMoveToCart={handleMoveWishlistToCart}
          onBrowseShop={() => scrollToSection('shop')}
        />

        <ProductQuickView
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          justAdded={quickViewProduct ? recentlyAddedId === quickViewProduct.id : false}
        />

        {/* Subtle non-intrusive toast feedback */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 rounded-full bg-espresso text-cream px-5 py-2.5 text-xs font-medium shadow-xl whitespace-nowrap border border-white/10"
            >
              {toastMessage}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
