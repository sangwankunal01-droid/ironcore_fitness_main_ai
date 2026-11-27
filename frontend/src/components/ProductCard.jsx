import React from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, onQuickView }) {
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="group rounded-xl overflow-hidden bg-surface-container-low border border-white/5 hover:border-primary-container/40 transition-all duration-300 flex flex-col justify-between shadow-lg">
      
      {/* Top Image & Badges */}
      <div className="relative aspect-square overflow-hidden bg-surface-container-lowest">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 items-start pointer-events-none">
          {product.badge && (
            <span className="px-2 py-0.5 rounded font-label-mono-sm text-[9px] uppercase font-bold tracking-wider bg-primary-container text-on-primary-container shadow">
              {product.badge}
            </span>
          )}
          {product.discountPercent > 0 && (
            <span className="px-1.5 py-0.5 rounded font-label-mono-sm text-[9px] uppercase font-bold bg-surface-container-highest/90 text-primary border border-primary/20">
              {product.discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          aria-label="Toggle Wishlist"
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            isWishlisted
              ? 'bg-primary-container text-on-primary-container'
              : 'bg-surface-container-lowest/70 backdrop-blur-md text-on-surface-variant hover:text-primary hover:bg-surface-container'
          }`}
        >
          <span
            className="material-symbols-outlined text-[18px]"
            style={{ fontVariationSettings: isWishlisted ? "'FILL' 1" : "'FILL' 0" }}
          >
            favorite
          </span>
        </button>

        {/* Quick View Overlay Button */}
        <button
          onClick={() => onQuickView(product)}
          className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded bg-surface-container-high/90 hover:bg-surface-container-highest backdrop-blur-md text-on-surface font-label-mono-sm text-[11px] uppercase tracking-wider font-semibold border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-[14px] text-primary-container">visibility</span>
          Quick View
        </button>
      </div>

      {/* Content & Details */}
      <div className="p-3.5 md:p-4 flex flex-col flex-1 justify-between gap-2">
        <div>
          <div className="flex items-center justify-between gap-1 mb-1">
            <span className="font-label-mono-sm text-[10px] text-primary-container uppercase font-bold truncate">
              {product.sku}
            </span>
            <div className="flex items-center gap-0.5 text-primary text-xs flex-shrink-0">
              <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                star
              </span>
              <span className="font-label-mono-sm text-[11px] font-bold">{product.rating}</span>
            </div>
          </div>

          <Link to={`/product/${product.id}`}>
            <h3 className="font-headline-sm text-base md:text-lg uppercase text-on-surface group-hover:text-primary transition-colors font-bold line-clamp-2 leading-snug">
              {product.name}
            </h3>
          </Link>

          <p className="font-body-sm text-xs text-on-surface-variant line-clamp-1 mt-1">
            {product.steelCaliber}
          </p>
        </div>

        {/* Pricing & CTA */}
        <div className="pt-2 border-t border-white/5 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-headline-sm text-xl md:text-2xl text-primary-container font-extrabold leading-none">
                {formatPrice(product.price)}
              </span>
            </div>
            {product.originalPrice && (
              <span className="font-label-mono-sm text-[10px] text-on-surface-variant line-through block mt-0.5">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            onClick={() => addToCart(product)}
            className="h-9 px-3.5 bg-primary-container hover:bg-secondary-container text-on-primary-container font-headline-sm text-sm uppercase tracking-wider rounded font-bold transition-all flex items-center gap-1 chamfer-btn shadow"
          >
            <span className="material-symbols-outlined text-[16px]">add_shopping_cart</span>
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>

      </div>

    </div>
  );
}
