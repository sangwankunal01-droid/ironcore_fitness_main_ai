import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PRODUCTS, CATEGORIES, formatPrice } from '../data/products';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { useToast } from '../context/ToastContext';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('pop');
  const [isFilterTrayOpen, setIsFilterTrayOpen] = useState(false);
  const [maxPrice, setMaxPrice] = useState(250000);
  const [selectedGauge, setSelectedGauge] = useState('all');
  const [selectedSeries, setSelectedSeries] = useState('all');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const { showToast } = useToast();

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: catId });
    }
  };

  const resetFilters = () => {
    setMaxPrice(250000);
    setSelectedGauge('all');
    setSelectedSeries('all');
    setSearchQuery('');
    showToast('Filters Reset to Default', null, 'restart_alt');
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      // Category
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      
      // Price
      if (p.price > maxPrice) return false;

      // Steel Gauge
      if (selectedGauge === '11ga' && !p.steelCaliber.includes('11-Gauge')) return false;
      if (selectedGauge === 'cast' && !p.steelCaliber.includes('Cast Iron')) return false;

      // Series
      if (selectedSeries !== 'all' && p.series !== selectedSeries) return false;

      // Text search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesSku = p.sku.toLowerCase().includes(q);
        const matchesCaliber = p.steelCaliber.toLowerCase().includes(q);
        const matchesDesc = p.shortDesc.toLowerCase().includes(q);
        if (!matchesName && !matchesSku && !matchesCaliber && !matchesDesc) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'asc') return a.price - b.price;
      if (sortBy === 'desc') return b.price - a.price;
      if (sortBy === 'disc') return (b.discountPercent || 0) - (a.discountPercent || 0);
      return b.rating - a.rating; // default popularity
    });
  }, [selectedCategory, maxPrice, selectedGauge, selectedSeries, searchQuery, sortBy]);

  return (
    <div className="flex flex-col w-full text-on-surface">
      
      {/* Search & Controls Bar */}
      <div className="px-gutter-mobile md:px-12 pt-4 pb-3 flex flex-col gap-3 bg-surface-container-low border-b border-white/5">
        <div className="max-w-7xl mx-auto w-full flex flex-col gap-3">
          
          {/* Search input with real-time filter */}
          <div className="relative w-full flex items-center">
            <div className="absolute left-3 text-on-surface-variant flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-[20px]">manage_search</span>
            </div>
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full h-11 pl-10 pr-10 bg-surface-container-lowest text-on-surface font-body-md text-sm rounded-lg focus:outline-none focus:ring-1 focus:ring-primary-container placeholder:text-on-surface-variant/50 border border-white/5 shadow-inner"
              placeholder="Search structural steel, plates, bars, racks..."
              type="text"
            />
            {searchQuery && (
              <button
                aria-label="Clear Search"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 w-7 h-7 flex items-center justify-center rounded-full bg-surface-container text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined text-[16px]">close</span>
              </button>
            )}
          </div>

          {/* Active Filter Strip & Results Counter Bar */}
          <div className="flex items-center justify-between pb-1">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary-container text-[18px]">precision_manufacturing</span>
              <span className="font-label-mono-sm text-xs uppercase text-on-surface tracking-wider">
                <strong className="text-primary-container font-semibold">
                  {filteredProducts.length} Heavy-Duty Items
                </strong>
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsFilterTrayOpen(!isFilterTrayOpen)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded border text-on-surface active:scale-95 transition-all ${
                  isFilterTrayOpen
                    ? 'bg-primary-container/20 border-primary-container text-primary-container font-bold'
                    : 'bg-surface-container hover:bg-surface-container-high border-white/10'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">tune</span>
                <span className="font-label-mono-sm text-xs uppercase tracking-wide">Filters</span>
              </button>
              
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="appearance-none bg-surface-container hover:bg-surface-container-high border border-white/10 text-on-surface font-label-mono-sm text-xs pl-2.5 pr-6 py-1.5 rounded focus:outline-none uppercase tracking-wider cursor-pointer"
                >
                  <option value="pop">Popularity</option>
                  <option value="asc">Price: Low to High</option>
                  <option value="desc">Price: High to Low</option>
                  <option value="disc">Discount %</option>
                </select>
                <span className="material-symbols-outlined absolute right-1 top-1.5 text-[16px] text-on-surface-variant pointer-events-none">
                  arrow_drop_down
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Collapsible Mechanical Specs Drawer */}
      {isFilterTrayOpen && (
        <div className="flex flex-col bg-surface-container-low px-gutter-mobile md:px-12 py-4 border-b border-white/10 animate-fade-in">
          <div className="max-w-7xl mx-auto w-full">
            <div className="flex items-center justify-between pb-2 border-b border-white/5">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary-container text-[18px]">tune</span>
                <span className="font-headline-sm text-lg uppercase tracking-wide text-on-surface">
                  Mechanical Specs Filter
                </span>
              </div>
              <button
                onClick={resetFilters}
                className="text-on-surface-variant font-label-mono-sm text-xs uppercase hover:text-primary transition-colors"
              >
                Clear All Filters
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              {/* Price Range */}
              <div className="p-3 bg-surface-container rounded-lg border border-white/5">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-headline-sm text-sm uppercase tracking-wider text-on-surface font-bold">
                    Max Price
                  </span>
                  <span className="font-label-mono-sm text-xs text-primary-container font-bold">
                    Up to {formatPrice(maxPrice)}
                  </span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="250000"
                  step="5000"
                  value={maxPrice}
                  onChange={e => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-primary-container h-1.5 bg-surface-container-highest rounded cursor-pointer"
                />
                <div className="flex justify-between font-label-mono-sm text-[10px] text-on-surface-variant mt-1">
                  <span>₹5,000</span>
                  <span>₹2,50,000</span>
                </div>
              </div>

              {/* Steel Caliber */}
              <div className="p-3 bg-surface-container rounded-lg border border-white/5">
                <span className="font-headline-sm text-sm uppercase tracking-wider text-on-surface block mb-2 font-bold">
                  Steel Gauge Standard
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setSelectedGauge(selectedGauge === '11ga' ? 'all' : '11ga')}
                    className={`px-2.5 py-1 rounded font-label-mono-sm text-[11px] uppercase transition-all ${
                      selectedGauge === '11ga'
                        ? 'bg-primary-container text-on-primary-container font-bold'
                        : 'bg-surface-container-highest text-on-surface-variant'
                    }`}
                  >
                    11-Gauge Structural
                  </button>
                  <button
                    onClick={() => setSelectedGauge(selectedGauge === 'cast' ? 'all' : 'cast')}
                    className={`px-2.5 py-1 rounded font-label-mono-sm text-[11px] uppercase transition-all ${
                      selectedGauge === 'cast'
                        ? 'bg-primary-container text-on-primary-container font-bold'
                        : 'bg-surface-container-highest text-on-surface-variant'
                    }`}
                  >
                    Cast Iron ASTM-A48
                  </button>
                </div>
              </div>

              {/* Series */}
              <div className="p-3 bg-surface-container rounded-lg border border-white/5">
                <span className="font-headline-sm text-sm uppercase tracking-wider text-on-surface block mb-2 font-bold">
                  Manufacturing Series
                </span>
                <div className="flex flex-wrap gap-2">
                  {['Vulcan Series', 'Apex Commercial', 'IRONCORE Pro'].map(series => (
                    <button
                      key={series}
                      onClick={() => setSelectedSeries(selectedSeries === series ? 'all' : series)}
                      className={`px-2 py-0.5 rounded text-[11px] font-label-mono-sm transition-all ${
                        selectedSeries === series
                          ? 'bg-primary-container text-on-primary-container font-bold'
                          : 'bg-surface-container-highest text-on-surface'
                      }`}
                    >
                      {series}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Horizontal Category Chips */}
      <div className="sticky top-16 z-30 bg-surface-container-lowest/95 backdrop-blur-md px-gutter-mobile md:px-12 py-2.5 border-b border-white/5 shadow-sm overflow-x-auto no-scrollbar flex items-center gap-2">
        <div className="max-w-7xl mx-auto w-full flex items-center gap-2">
          {CATEGORIES.map(category => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                className={`flex-shrink-0 px-3.5 py-1.5 rounded font-headline-sm text-[15px] uppercase tracking-wider font-bold transition-all ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container shadow-sm'
                    : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                }`}
              >
                {category.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Product Catalog Grid */}
      <div className="max-w-7xl mx-auto w-full px-gutter-mobile md:px-12 py-6">
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center justify-center bg-surface-container-low rounded-xl border border-white/5 p-8">
            <span className="material-symbols-outlined text-[48px] text-on-surface-variant/40 mb-2">
              inventory_2
            </span>
            <h3 className="font-headline-sm text-2xl uppercase text-on-surface font-bold">
              No Machinery Matching Criteria
            </h3>
            <p className="font-body-sm text-sm text-on-surface-variant max-w-sm mt-1">
              Try adjusting your price filter range, clearing search terms, or resetting category selections.
            </p>
            <button
              onClick={resetFilters}
              className="mt-4 px-6 py-2.5 bg-primary-container hover:bg-secondary-container text-on-primary-container rounded font-headline-sm text-base uppercase tracking-wider font-bold transition-all chamfer-btn"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        )}

        {/* Catalog calibration stamp */}
        <div className="pt-8 pb-4 flex flex-col items-center gap-3">
          <button
            onClick={() => showToast('All Commercial Units Active in Current Catalog', null, 'done_all')}
            className="px-8 py-3 bg-surface-container hover:bg-surface-container-high text-on-surface rounded-lg font-headline-sm text-base uppercase tracking-wider font-bold border border-white/10 active:scale-95 transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px] text-primary-container">sync</span>
            <span>Batch 1 of 1 Fully Calibrated ({filteredProducts.length} Items)</span>
          </button>
        </div>
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}

    </div>
  );
}
