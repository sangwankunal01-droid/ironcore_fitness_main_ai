import React from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function MobileNav() {
  const { totalUnits } = useCart();

  const linkClass = ({ isActive }) =>
    `flex-1 flex flex-col items-center justify-center h-full min-w-[44px] gap-0.5 transition-colors ${
      isActive ? 'text-primary-container font-semibold' : 'text-on-surface-variant hover:text-on-surface'
    }`;

  return (
    <nav className="md:hidden fixed bottom-0 w-full z-50 pb-safe bg-surface-container-lowest/95 backdrop-blur-xl border-t border-white/10 shadow-[0_-4px_16px_rgba(0,0,0,0.8)]">
      <div className="h-16 px-space-sm flex items-center justify-around">
        
        <NavLink to="/" end className={linkClass}>
          <span className="material-symbols-outlined text-[22px]">home</span>
          <span className="font-label-mono-sm text-[10px] tracking-wider uppercase">Home</span>
        </NavLink>

        <NavLink to="/shop" className={linkClass}>
          <span className="material-symbols-outlined text-[22px]">grid_view</span>
          <span className="font-label-mono-sm text-[10px] tracking-wider uppercase">Shop</span>
        </NavLink>

        <NavLink to="/product/vulcan-rack" className={linkClass}>
          <span className="material-symbols-outlined text-[22px]">fitness_center</span>
          <span className="font-label-mono-sm text-[10px] tracking-wider uppercase">Product</span>
        </NavLink>

        <NavLink to="/cart" className={linkClass}>
          <div className="relative">
            <span className="material-symbols-outlined text-[22px]">shopping_cart</span>
            {totalUnits > 0 && (
              <span className="absolute -top-1 -right-2 min-w-[16px] h-[16px] px-1 bg-primary-container text-on-primary-container font-label-mono-sm text-[9px] rounded-full flex items-center justify-center font-bold">
                {totalUnits}
              </span>
            )}
          </div>
          <span className="font-label-mono-sm text-[10px] tracking-wider uppercase">Cart</span>
        </NavLink>

        <NavLink to="/about" className={linkClass}>
          <span className="material-symbols-outlined text-[22px]">verified</span>
          <span className="font-label-mono-sm text-[10px] tracking-wider uppercase">About</span>
        </NavLink>

      </div>
    </nav>
  );
}
