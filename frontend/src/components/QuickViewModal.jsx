import React from 'react';
import { formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';

export default function QuickViewModal({ product, onClose }) {
  const { addToCart } = useCart();

  if (!product) return null;

  const handleAdd = () => {
    addToCart(product);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-surface-container-lowest/80 backdrop-blur-md flex flex-col justify-end transition-opacity duration-300"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl mx-auto bg-surface-container p-gutter-mobile md:p-6 rounded-t-xl shadow-2xl flex flex-col gap-space-sm border-t border-white/10"
        onClick={e => e.stopPropagation()}
      >
        <div className="w-12 h-1 bg-surface-container-highest rounded-full mx-auto mb-1"></div>
        
        <div className="flex items-start justify-between">
          <div>
            <span className="font-label-mono-sm text-xs text-primary-container uppercase tracking-wider font-bold">
              Quick Spec Inspection • {product.sku}
            </span>
            <h2 className="font-headline-sm text-2xl uppercase text-on-surface mt-0.5 font-bold">
              {product.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="flex items-baseline gap-2 py-1">
          <span className="font-headline-sm text-3xl text-primary-container font-extrabold">
            {formatPrice(product.price)}
          </span>
          <span className="font-label-mono-sm text-xs text-primary uppercase font-bold">
            Direct Factory Rate (Incl. 18% GST)
          </span>
        </div>

        <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
          {product.description || product.shortDesc}
        </p>

        <div className="grid grid-cols-2 gap-2 my-2 p-3 bg-surface-container-low rounded border border-white/5 font-label-mono-sm text-xs">
          <div>
            <span className="text-on-surface-variant block text-[10px] uppercase">Steel Caliber:</span>
            <span className="text-on-surface font-semibold">{product.steelCaliber}</span>
          </div>
          <div>
            <span className="text-on-surface-variant block text-[10px] uppercase">Series Standard:</span>
            <span className="text-primary-container font-semibold">{product.series}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-3 border-t border-white/5">
          <button
            onClick={handleAdd}
            className="flex-1 py-3.5 bg-primary-container hover:bg-secondary-container text-on-primary-container rounded font-headline-sm text-lg uppercase tracking-wider font-bold transition-all chamfer-btn"
          >
            Add To Bag
          </button>
          <button
            onClick={onClose}
            className="px-5 py-3.5 bg-surface-container-highest hover:bg-surface-bright text-on-surface rounded font-headline-sm text-lg uppercase tracking-wider font-bold transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
