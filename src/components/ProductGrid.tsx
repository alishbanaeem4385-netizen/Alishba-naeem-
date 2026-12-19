import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, ShoppingBag, Check } from 'lucide-react';
import { CollectionKey, Product } from '../data/products';
import { NailArtPreview } from './NailArtPreview';

export type PriceFilter = 'all' | 'under-23' | '23-to-26' | '27-plus';
export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc';

interface ProductGridProps {
  products: Product[];
  selectedCollection: 'all' | CollectionKey;
  onCollectionChange: (col: 'all' | CollectionKey) => void;
  priceFilter: PriceFilter;
  onPriceFilterChange: (price: PriceFilter) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product) => void;
  recentlyAddedId: string | null;
  onQuickView: (product: Product) => void;
}

const COLLECTION_TABS: { key: 'all' | CollectionKey; label: string }[] = [
  { key: 'all', label: 'All Sets' },
  { key: 'french-tips', label: 'French Tips' },
  { key: 'chrome-dreams', label: 'Chrome Dreams' },
  { key: 'minimal-chic', label: 'Minimal Chic' },
  { key: 'best-sellers', label: 'Best Sellers' },
];

const PRICE_OPTIONS: { key: PriceFilter; label: string }[] = [
  { key: 'all', label: 'All prices' },
  { key: 'under-23', label: 'Under $23' },
  { key: '23-to-26', label: '$23 – $26' },
  { key: '27-plus', label: '$27+' },
];

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  selectedCollection,
  onCollectionChange,
  priceFilter,
  onPriceFilterChange,
  sortBy,
  onSortChange,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  recentlyAddedId,
  onQuickView,
}) => {
  const filteredProducts = useMemo(() => {
    const base = products.filter((item) => {
      if (selectedCollection !== 'all' && !item.collections.includes(selectedCollection)) {
        return false;
      }
      if (priceFilter === 'under-23' && item.price >= 23) return false;
      if (priceFilter === '23-to-26' && (item.price < 23 || item.price > 26)) return false;
      if (priceFilter === '27-plus' && item.price < 27) return false;
      return true;
    });

    const sorted = [...base];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'featured':
      default:
        break;
    }
    return sorted;
  }, [products, selectedCollection, priceFilter, sortBy]);

  const resetFilters = () => {
    onCollectionChange('all');
    onPriceFilterChange('all');
    onSortChange('featured');
  };

  return (
    <section
      id="shop"
      aria-labelledby="shop-heading"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-t border-espresso/8"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs sm:text-sm font-medium text-espresso-muted mb-2">
            Salon-grade press-on sets
          </p>
          <h2
            id="shop-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-espresso tracking-tight"
          >
            The Full Nail Bar
          </h2>
        </div>
        <p className="text-sm text-espresso-muted tabular-nums">
          Showing {filteredProducts.length} of {products.length} sets · Prices in USD
        </p>
      </div>

      {/* Filters & Sorting Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-espresso/8">
        {/* Collection Filter Buttons */}
        <div
          role="tablist"
          aria-label="Filter by collection"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-chrome/60 rounded-full w-fit"
        >
          {COLLECTION_TABS.map((tab) => {
            const active = selectedCollection === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCollectionChange(tab.key)}
                className={`px-3.5 py-2 text-xs font-medium rounded-full transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-espresso text-cream shadow-sm'
                    : 'text-espresso/80 hover:text-espresso'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Price Filter & Sort Select */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label htmlFor="price-filter" className="text-xs font-medium text-espresso-muted whitespace-nowrap">
              Price
            </label>
            <select
              id="price-filter"
              value={priceFilter}
              onChange={(e) => onPriceFilterChange(e.target.value as PriceFilter)}
              className="h-10 rounded-full bg-cream-soft border border-chrome-dark px-3.5 text-xs font-medium text-espresso cursor-pointer hover:border-espresso/40"
            >
              {PRICE_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-products" className="text-xs font-medium text-espresso-muted whitespace-nowrap">
              Sort
            </label>
            <select
              id="sort-products"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="h-10 rounded-full bg-cream-soft border border-chrome-dark px-3.5 text-xs font-medium text-espresso cursor-pointer hover:border-espresso/40"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-espresso/10 bg-cream-soft p-12 text-center">
          <h3 className="font-display text-2xl font-semibold text-espresso mb-2">
            No nail sets match those filters
          </h3>
          <p className="text-sm text-espresso-muted mb-6">
            Try resetting your collection or price range to browse all 12 sets.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center rounded-full bg-espresso px-6 py-2.5 text-xs font-semibold text-cream hover:bg-hot-pink transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            const justAdded = recentlyAddedId === product.id;

            return (
              <motion.article
                layout
                key={product.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col rounded-3xl bg-cream-soft/95 border border-espresso/6 overflow-hidden shadow-[0_8px_28px_rgba(43,35,53,0.045)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(43,35,53,0.09)] transition-all duration-300"
              >
                {/* Media Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-chrome">
                  <button
                    type="button"
                    onClick={() => onQuickView(product)}
                    aria-label={`View details for ${product.name}`}
                    className="block w-full h-full cursor-pointer"
                  >
                    <NailArtPreview
                      image={product.image}
                      studioFinish={product.studioFinish}
                      shape={product.shape}
                      name={product.name}
                      alt={product.imageAlt}
                      objectPosition={product.objectPosition}
                      className="transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </button>

                  {/* Wishlist toggle button */}
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={
                      isWishlisted
                        ? `Remove ${product.name} from wishlist`
                        : `Add ${product.name} to wishlist`
                    }
                    aria-pressed={isWishlisted}
                    className={`absolute top-3 right-3 z-20 inline-flex items-center justify-center h-10 w-10 rounded-full backdrop-blur-md transition-colors cursor-pointer ${
                      isWishlisted
                        ? 'bg-hot-pink text-white shadow-md'
                        : 'bg-white/85 text-espresso hover:bg-white hover:text-hot-pink-dark'
                    }`}
                  >
                    <Heart
                      className="w-4 h-4"
                      fill={isWishlisted ? 'currentColor' : 'none'}
                      strokeWidth={2}
                    />
                  </button>
                </div>

                {/* Content Block — clean unboxed metadata & aligned price baseline */}
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 text-xs text-espresso-muted mb-2">
                    <span className="truncate capitalize">
                      {product.primaryCollectionLabel} · {product.shape} · {product.length}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-espresso whitespace-nowrap shrink-0 tabular-nums">
                      <Star className="w-3.5 h-3.5 text-hot-pink fill-hot-pink" aria-hidden="true" />
                      {product.rating.toFixed(1)}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-espresso leading-snug">
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        className="text-left hover:text-hot-pink-dark transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </h3>
                    <p className="text-base font-semibold text-espresso tabular-nums whitespace-nowrap shrink-0">
                      ${product.price.toFixed(2)}
                    </p>
                  </div>

                  <p className="text-sm text-espresso-muted leading-relaxed mb-5 line-clamp-2 flex-1">
                    {product.shortDescription}
                  </p>

                  <div className="flex items-center gap-2.5 pt-2 mt-auto">
                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      className={`flex-1 inline-flex items-center justify-center gap-2 h-11 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        justAdded
                          ? 'bg-lilac text-espresso'
                          : 'bg-espresso text-cream hover:bg-hot-pink'
                      }`}
                    >
                      {justAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Added to Bag</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add to Bag</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      aria-label={`Preview ${product.name} specifications`}
                      className="inline-flex items-center justify-center h-11 px-4 rounded-full border border-chrome-dark text-xs font-medium text-espresso hover:border-espresso/50 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
};
