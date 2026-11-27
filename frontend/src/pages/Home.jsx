import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS, formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function Home() {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Dynamic countdown timer
  const [timeLeft, setTimeLeft] = useState({ hours: 9, mins: 44, secs: 18 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, mins: 59, secs: 59 };
        return { hours: 12, mins: 0, secs: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const copyPromoCode = () => {
    navigator.clipboard?.writeText('IRONPRO');
    showToast('Code IRONPRO copied! 40% OFF ready in cart', null, 'content_copy');
  };

  const vulcanProduct = PRODUCTS.find(p => p.id === 'vulcan-rack') || PRODUCTS[0];

  return (
    <div className="flex flex-col w-full text-on-surface">
      
      {/* TOP FLASH TICKER */}
      <div className="w-full bg-surface-container-lowest px-gutter-mobile py-2.5 flex items-center justify-between border-b border-white/5">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="flex h-2 w-2 rounded-full bg-primary-container animate-pulse flex-shrink-0"></span>
            <span className="font-label-mono-sm text-xs uppercase tracking-wider text-primary truncate font-bold">
              DIWALI PRO POWER DROP: UP TO 40% OFF COMMERCIAL RIGS
            </span>
          </div>
          <div
            onClick={copyPromoCode}
            className="flex items-center gap-1.5 flex-shrink-0 bg-surface-container-high px-2 py-0.5 rounded border border-white/10 cursor-pointer hover:bg-surface-container-highest transition-colors"
          >
            <span className="font-label-mono-sm text-xs text-on-surface-variant font-bold">CODE:</span>
            <span className="font-label-mono-sm text-xs text-primary-container font-extrabold tracking-widest">
              IRONPRO
            </span>
            <span className="material-symbols-outlined text-[14px] text-on-surface-variant">content_copy</span>
          </div>
        </div>
      </div>

      {/* HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest border-b border-white/5">
        <div
          className="relative w-full min-h-[480px] md:min-h-[580px] bg-cover bg-center flex flex-col justify-end p-gutter-mobile md:p-12"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCv8h3LwJ1UhA-iY7IrB-GRSX8pNQB_rf2rZwLiDWXkOSEDMO6ERT9erZXjIhNK56-VlAHL_nFl3o6cAJgFVgTudluB8VF6eLIWvwUsJB_cu-v6S8LyCLngJ1TegFXGzTlRIZqI3gVo2KVbKiz9AKiWPWQ7tkI7Q7w7oMziOeaSMe1zavbRIPespKG5VXZXYnaBRrLIbNAsmXM6gZgOg5WT2GAdWBN8hurSV0Oceso')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/80 to-transparent pointer-events-none"></div>

          <div className="relative z-10 max-w-4xl flex flex-col gap-3">
            <div className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 bg-surface-container-highest/90 backdrop-blur-md rounded text-primary-container border border-primary-container/20">
              <span className="material-symbols-outlined text-[16px]">verified</span>
              <span className="font-label-mono-sm text-xs uppercase tracking-wider font-bold">
                Commercial Grade Certified • 11-Gauge Monolith
              </span>
            </div>

            <h1 className="font-headline-lg text-4xl md:text-6xl lg:text-7xl uppercase text-on-surface leading-none font-extrabold tracking-wide drop-shadow-md">
              BUILD STRENGTH.<br />
              PUSH LIMITS.<br />
              <span className="text-primary-container">BE UNSTOPPABLE.</span>
            </h1>

            <p className="font-body-md text-on-surface-variant max-w-xl text-base md:text-lg">
              Precision Gym Equipment Designed for Champions. Engineered from calibrated 11-gauge steel for peak biomechanical performance and lifetime durability.
            </p>

            <div className="flex items-center gap-3 pt-2 max-w-md">
              <Link
                to="/shop"
                className="flex-1 h-12 bg-primary-container hover:bg-secondary-container text-on-primary-container font-headline-sm text-xl uppercase tracking-wider flex items-center justify-center rounded font-bold shadow-lg shadow-primary-container/25 active:scale-95 transition-all chamfer-btn"
              >
                SHOP ALL GEAR
              </Link>
              <Link
                to="/product/vulcan-rack"
                className="flex-1 h-12 bg-surface-container-high/90 hover:bg-surface-container-highest backdrop-blur-md text-on-surface font-headline-sm text-xl uppercase tracking-wider flex items-center justify-center rounded font-bold border border-white/10 active:scale-95 transition-all"
              >
                EXPLORE RACK
              </Link>
            </div>

            {/* Telemetry Badges */}
            <div className="grid grid-cols-3 gap-2 pt-4 max-w-md">
              <div className="flex flex-col items-center justify-center p-2.5 rounded bg-surface-container/80 backdrop-blur-sm text-center border border-white/5">
                <span className="font-headline-sm text-2xl text-primary font-bold leading-none">11-GA</span>
                <span className="font-label-mono-sm text-on-surface-variant text-[10px] mt-1">Monolithic Steel</span>
              </div>
              <div className="flex flex-col items-center justify-center p-2.5 rounded bg-surface-container/80 backdrop-blur-sm text-center border border-white/5">
                <span className="font-headline-sm text-2xl text-primary font-bold leading-none">FREE</span>
                <span className="font-label-mono-sm text-on-surface-variant text-[10px] mt-1">Pan-India Setup</span>
              </div>
              <div className="flex flex-col items-center justify-center p-2.5 rounded bg-surface-container/80 backdrop-blur-sm text-center border border-white/5">
                <span className="font-headline-sm text-2xl text-primary font-bold leading-none">10-YR</span>
                <span className="font-label-mono-sm text-on-surface-variant text-[10px] mt-1">Frame Warranty</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FLASH SALE TICKER BAR WITH COUNTDOWN */}
      <section className="max-w-7xl mx-auto w-full px-gutter-mobile md:px-12 py-6">
        <div className="p-4 md:p-6 rounded-lg bg-surface-container-low border border-primary-container/30 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded bg-primary-container/20 flex items-center justify-center text-primary-container flex-shrink-0">
              <span className="material-symbols-outlined text-[28px]">timer</span>
            </div>
            <div>
              <span className="font-label-mono-sm text-[11px] text-primary-container uppercase font-bold tracking-widest">
                Limited Factory Batch
              </span>
              <h2 className="font-headline-sm text-2xl uppercase text-on-surface font-bold">
                Diwali Pro Power Drop Ends In:
              </h2>
            </div>
          </div>

          {/* Dynamic Live Countdown */}
          <div className="flex items-center gap-2 font-mono-spec">
            <div className="bg-surface-container px-3 py-1.5 rounded border border-white/10 text-center min-w-[54px]">
              <span className="text-2xl font-bold text-primary-container">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="block text-[9px] text-on-surface-variant uppercase">Hours</span>
            </div>
            <span className="text-primary text-xl font-bold">:</span>
            <div className="bg-surface-container px-3 py-1.5 rounded border border-white/10 text-center min-w-[54px]">
              <span className="text-2xl font-bold text-primary-container">
                {String(timeLeft.mins).padStart(2, '0')}
              </span>
              <span className="block text-[9px] text-on-surface-variant uppercase">Mins</span>
            </div>
            <span className="text-primary text-xl font-bold">:</span>
            <div className="bg-surface-container px-3 py-1.5 rounded border border-white/10 text-center min-w-[54px]">
              <span className="text-2xl font-bold text-primary-container">
                {String(timeLeft.secs).padStart(2, '0')}
              </span>
              <span className="block text-[9px] text-on-surface-variant uppercase">Secs</span>
            </div>
          </div>

          <Link
            to="/shop"
            className="px-5 py-2.5 bg-primary-container hover:bg-secondary-container text-on-primary-container font-headline-sm text-lg uppercase tracking-wider rounded font-bold transition-all active:scale-95"
          >
            Claim Offer
          </Link>
        </div>
      </section>

      {/* EQUIPMENT CATEGORIES */}
      <section className="max-w-7xl mx-auto w-full px-gutter-mobile md:px-12 py-6">
        <div className="flex items-baseline justify-between mb-4">
          <div>
            <span className="font-label-mono-sm text-[11px] text-primary-container uppercase tracking-widest font-bold">
              Engineered Hierarchy
            </span>
            <h2 className="font-headline-sm text-3xl uppercase text-on-surface font-extrabold tracking-wide">
              Heavy Machinery Categories
            </h2>
          </div>
          <Link
            to="/shop"
            className="font-label-mono-sm text-xs text-on-surface-variant hover:text-primary uppercase tracking-wider flex items-center gap-1 transition-colors"
          >
            View All ({PRODUCTS.length}) <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <div
            onClick={() => navigate('/shop?category=racks')}
            className="p-4 rounded-lg bg-surface-container hover:bg-surface-container-high border border-white/5 hover:border-primary-container/40 transition-all cursor-pointer group flex flex-col items-center text-center"
          >
            <span className="material-symbols-outlined text-3xl text-primary-container mb-2 group-hover:scale-110 transition-transform">
              view_in_ar
            </span>
            <span className="font-headline-sm text-lg uppercase text-on-surface font-bold">Racks & Cages</span>
            <span className="font-label-mono-sm text-[10px] text-on-surface-variant">11-Gauge Structural</span>
          </div>

          <div
            onClick={() => navigate('/shop?category=machines')}
            className="p-4 rounded-lg bg-surface-container hover:bg-surface-container-high border border-white/5 hover:border-primary-container/40 transition-all cursor-pointer group flex flex-col items-center text-center"
          >
            <span className="material-symbols-outlined text-3xl text-primary-container mb-2 group-hover:scale-110 transition-transform">
              precision_manufacturing
            </span>
            <span className="font-headline-sm text-lg uppercase text-on-surface font-bold">Strength Machines</span>
            <span className="font-label-mono-sm text-[10px] text-on-surface-variant">Linear Glide Cables</span>
          </div>

          <div
            onClick={() => navigate('/shop?category=weights')}
            className="p-4 rounded-lg bg-surface-container hover:bg-surface-container-high border border-white/5 hover:border-primary-container/40 transition-all cursor-pointer group flex flex-col items-center text-center"
          >
            <span className="material-symbols-outlined text-3xl text-primary-container mb-2 group-hover:scale-110 transition-transform">
              fitness_center
            </span>
            <span className="font-headline-sm text-lg uppercase text-on-surface font-bold">Free Weights</span>
            <span className="font-label-mono-sm text-[10px] text-on-surface-variant">ASTM-A48 Cast Iron</span>
          </div>

          <div
            onClick={() => navigate('/shop?category=benches')}
            className="p-4 rounded-lg bg-surface-container hover:bg-surface-container-high border border-white/5 hover:border-primary-container/40 transition-all cursor-pointer group flex flex-col items-center text-center"
          >
            <span className="material-symbols-outlined text-3xl text-primary-container mb-2 group-hover:scale-110 transition-transform">
              airline_seat_recline_normal
            </span>
            <span className="font-headline-sm text-lg uppercase text-on-surface font-bold">FID Benches</span>
            <span className="font-label-mono-sm text-[10px] text-on-surface-variant">500kg Load Tested</span>
          </div>

          <div
            onClick={() => navigate('/shop?category=weights')}
            className="p-4 rounded-lg bg-surface-container hover:bg-surface-container-high border border-white/5 hover:border-primary-container/40 transition-all cursor-pointer group flex flex-col items-center text-center"
          >
            <span className="material-symbols-outlined text-3xl text-primary-container mb-2 group-hover:scale-110 transition-transform">
              album
            </span>
            <span className="font-headline-sm text-lg uppercase text-on-surface font-bold">Olympic Plates</span>
            <span className="font-label-mono-sm text-[10px] text-on-surface-variant">±10g Calibrated</span>
          </div>

          <div
            onClick={() => navigate('/about')}
            className="p-4 rounded-lg bg-surface-container hover:bg-surface-container-high border border-white/5 hover:border-primary-container/40 transition-all cursor-pointer group flex flex-col items-center text-center"
          >
            <span className="material-symbols-outlined text-3xl text-primary-container mb-2 group-hover:scale-110 transition-transform">
              handyman
            </span>
            <span className="font-headline-sm text-lg uppercase text-on-surface font-bold">B2B Outfitting</span>
            <span className="font-label-mono-sm text-[10px] text-on-surface-variant">Full Facility 3D CAD</span>
          </div>
        </div>
      </section>

      {/* FEATURED SPOTLIGHT: VULCAN RACK 3.0 HERO HIGHLIGHT */}
      <section className="max-w-7xl mx-auto w-full px-gutter-mobile md:px-12 py-8">
        <div className="rounded-xl overflow-hidden bg-surface-container-low border border-white/10 grid grid-cols-1 lg:grid-cols-2 shadow-2xl">
          <div className="relative h-72 lg:h-auto overflow-hidden">
            <img
              className="w-full h-full object-cover"
              src={vulcanProduct.images[0]}
              alt={vulcanProduct.name}
            />
            <div className="absolute top-4 left-4 bg-primary-container text-on-primary-container px-2.5 py-1 rounded font-headline-sm text-sm uppercase font-bold">
              FLAGSHIP POWER CAGE
            </div>
          </div>
          <div className="p-6 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-primary-container font-headline-sm text-sm tracking-wider uppercase font-bold">
                  {vulcanProduct.sku} • 1,200KG YIELD
                </span>
              </div>
              <h3 className="font-headline-sm text-3xl lg:text-4xl uppercase text-on-surface font-extrabold leading-tight">
                {vulcanProduct.name}
              </h3>
              <p className="font-body-md text-on-surface-variant mt-2 leading-relaxed">
                {vulcanProduct.shortDesc}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-2.5 py-1 bg-surface-container rounded text-on-surface font-label-mono-sm text-xs">
                  Laser Cut Upright Numbers
                </span>
                <span className="px-2.5 py-1 bg-surface-container rounded text-on-surface font-label-mono-sm text-xs">
                  Westside Spacing
                </span>
                <span className="px-2.5 py-1 bg-surface-container rounded text-on-surface font-label-mono-sm text-xs">
                  Multi-Grip Chin-Up Bar
                </span>
              </div>
            </div>
            <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="font-label-mono-sm text-xs text-on-surface-variant uppercase">
                  Factory Direct Special
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-headline-sm text-3xl text-primary-container font-extrabold">
                    {formatPrice(vulcanProduct.price)}
                  </span>
                  <span className="font-label-mono-sm text-sm text-on-surface-variant line-through">
                    {formatPrice(vulcanProduct.originalPrice)}
                  </span>
                </div>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  onClick={() => addToCart(vulcanProduct)}
                  className="flex-1 sm:flex-none px-6 py-3 bg-primary-container hover:bg-secondary-container text-on-primary-container font-headline-sm text-lg uppercase tracking-wider rounded font-bold transition-all chamfer-btn"
                >
                  Add To Bag
                </button>
                <Link
                  to={`/product/${vulcanProduct.id}`}
                  className="flex-1 sm:flex-none px-5 py-3 bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-headline-sm text-lg uppercase tracking-wider rounded font-bold transition-all text-center"
                >
                  View Specs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS & ASSURANCE */}
      <section className="max-w-7xl mx-auto w-full px-gutter-mobile md:px-12 py-8">
        <div className="text-center mb-6">
          <span className="font-label-mono-sm text-xs text-primary-container uppercase font-bold tracking-widest">
            Validated In The Iron Field
          </span>
          <h2 className="font-headline-sm text-3xl uppercase text-on-surface font-extrabold">
            Trusted By 500+ High-Performance Gyms
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-lg bg-surface-container-low border border-white/5 flex flex-col justify-between">
            <div className="flex text-primary-container mb-2">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
              ))}
            </div>
            <p className="font-body-sm text-on-surface-variant italic leading-relaxed">
              "We equipped our entire Mumbai powerlifting facility with IRONCORE Vulcan Racks and bars. The 11-gauge steel is indestructible even under 350kg+ squat drops."
            </p>
            <div className="mt-4 pt-3 border-t border-white/5">
              <div className="font-headline-sm text-base uppercase text-on-surface font-bold">
                Vikramaditya Shinde
              </div>
              <span className="font-label-mono-sm text-[10px] text-tertiary">
                Head Coach, Barbarian Strength Club (Mumbai)
              </span>
            </div>
          </div>

          <div className="p-5 rounded-lg bg-surface-container-low border border-white/5 flex flex-col justify-between">
            <div className="flex text-primary-container mb-2">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
              ))}
            </div>
            <p className="font-body-sm text-on-surface-variant italic leading-relaxed">
              "The finish quality and tolerances rival international import brands at half the freight and lead time. Delivery to Bangalore was completed in sealed pallets."
            </p>
            <div className="mt-4 pt-3 border-t border-white/5">
              <div className="font-headline-sm text-base uppercase text-on-surface font-bold">
                Ananya Deshmukh
              </div>
              <span className="font-label-mono-sm text-[10px] text-tertiary">
                Founder, Peak Biomechanics (Bengaluru)
              </span>
            </div>
          </div>

          <div className="p-5 rounded-lg bg-surface-container-low border border-white/5 flex flex-col justify-between">
            <div className="flex text-primary-container mb-2">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
              ))}
            </div>
            <p className="font-body-sm text-on-surface-variant italic leading-relaxed">
              "The Smith machine and adjustable FID benches are buttery smooth. Customers immediately notice the knurling grip and stability compared to commercial gym chains."
            </p>
            <div className="mt-4 pt-3 border-t border-white/5">
              <div className="font-headline-sm text-base uppercase text-on-surface font-bold">
                Rajeev Mehta
              </div>
              <span className="font-label-mono-sm text-[10px] text-tertiary">
                Director, Steel Ironhouse (New Delhi)
              </span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
