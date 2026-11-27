import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { PRODUCTS, formatPrice } from '../data/products';

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const results = PRODUCTS.filter(p => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.steelCaliber.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q)
    );
  });

  const handleSelectProduct = (id) => {
    onClose();
    navigate(`/product/${id}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-surface-container-lowest/85 backdrop-blur-md flex flex-col items-center justify-start pt-16 px-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-surface-container-low rounded-xl border border-white/10 shadow-2xl p-4 flex flex-col gap-3"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <span className="material-symbols-outlined text-primary-container text-[24px]">search</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search gear, specifications, SKU..."
            className="flex-1 bg-transparent text-on-surface font-body-md text-base focus:outline-none placeholder:text-on-surface-variant/60"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="w-7 h-7 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface text-xs"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          )}
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Live Search Results List */}
        <div className="max-h-[60vh] overflow-y-auto flex flex-col gap-2 py-2">
          {results.length === 0 ? (
            <div className="p-8 text-center text-on-surface-variant font-label-mono-sm text-sm">
              No commercial machinery matched "{query}".
            </div>
          ) : (
            results.map(product => (
              <div
                key={product.id}
                onClick={() => handleSelectProduct(product.id)}
                className="p-2.5 rounded-lg bg-surface-container hover:bg-surface-container-high border border-white/5 hover:border-primary-container/40 transition-all cursor-pointer flex items-center gap-3"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-14 h-14 object-cover rounded bg-surface-container-lowest"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-label-mono-sm text-[10px] text-primary-container font-bold uppercase">
                      {product.sku}
                    </span>
                    <span className="text-on-surface-variant text-[11px]">• {product.steelCaliber}</span>
                  </div>
                  <h4 className="font-headline-sm text-base uppercase text-on-surface font-bold truncate">
                    {product.name}
                  </h4>
                </div>
                <div className="text-right">
                  <span className="font-headline-sm text-lg text-primary-container font-extrabold block">
                    {formatPrice(product.price)}
                  </span>
                  <span className="font-label-mono-sm text-[10px] text-primary uppercase font-bold">
                    Direct Rate
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
