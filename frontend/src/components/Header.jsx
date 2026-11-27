import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function Header({ onOpenSearch }) {
  const { totalUnits } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const navLinkClasses = ({ isActive }) =>
    `py-1.5 transition-colors uppercase tracking-wider font-label-mono-sm text-sm ${
      isActive
        ? 'text-primary-container border-b-2 border-primary-container font-bold'
        : 'text-on-surface-variant hover:text-on-surface'
    }`;

  return (
    <header className="fixed top-0 w-full z-50 pt-safe bg-surface-container-lowest/90 backdrop-blur-xl border-b border-white/5 shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
      <div className="max-w-7xl mx-auto h-16 px-space-md flex items-center justify-between gap-space-sm">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-space-sm group">
          <img
            alt="IRONCORE FITNESS Logo"
            className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
            src="https://lh3.googleusercontent.com/aida/ALJJyrCO2O9-NoffX-NzMKxPSxaUFVNo61RUPq7vWiEdYa995AQaQAZg7yYgAq8t-RidG9TrrEChshLI81sxzfwVIHLOjYsiz0DOlLm_9kJS3C_cSAVybp91EjoJ3T25xZtscXSvtGM_NvJVANMoWzejux2WFUrmbm2v6ImYEXpEpArQRVCmxjS0pBV2JbMYhMkk_0c2JPUNnpCOJ35Goh0K4FXAbwfqnX6AXQffRbBP2hQ1"
          />
          <span className="font-headline-sm text-2xl uppercase tracking-wider text-on-surface select-none font-extrabold">
            IRONCORE
          </span>
          <span className="hidden md:inline-block px-2 py-0.5 rounded text-[10px] font-label-mono-sm uppercase tracking-widest bg-primary-container/20 text-primary-container font-bold border border-primary-container/30">
            PRO
          </span>
        </Link>

        {/* Desktop Navigation Menu */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-label-mono-sm uppercase tracking-wider">
          <NavLink to="/" end className={navLinkClasses}>
            Home
          </NavLink>
          <NavLink to="/shop" className={navLinkClasses}>
            Shop Gear
          </NavLink>
          <NavLink to="/product/vulcan-rack" className={navLinkClasses}>
            Vulcan Rack 3.0
          </NavLink>
          <NavLink to="/cart" className={navLinkClasses}>
            Equipment Bag
          </NavLink>
          <NavLink to="/about" className={navLinkClasses}>
            Factory & B2B
          </NavLink>
        </nav>

        {/* Action Icons */}
        <div className="flex items-center gap-space-xs">
          {/* Search Trigger */}
          <button
            aria-label="Search Catalog"
            onClick={onOpenSearch}
            className="w-11 h-11 flex items-center justify-center rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[22px]">search</span>
          </button>

          {/* Wishlist Shortcut */}
          <button
            aria-label="Wishlist"
            onClick={() => {
              navigate('/shop');
              showToast('Showing Calibrated Equipment Catalog', null, 'favorite');
            }}
            className="hidden sm:flex w-11 h-11 items-center justify-center rounded-lg text-on-surface-variant hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[22px]">favorite_border</span>
          </button>

          {/* Cart Bag Trigger */}
          <Link
            aria-label="View Cart"
            to="/cart"
            className="relative w-11 h-11 flex items-center justify-center rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[22px]">shopping_bag</span>
            {totalUnits > 0 && (
              <span className="cart-badge-count absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 bg-primary-container text-on-primary-container font-label-mono-sm text-[11px] rounded-full flex items-center justify-center font-bold ring-2 ring-surface-container-lowest">
                {totalUnits}
              </span>
            )}
          </Link>

          {/* User Profile Avatar */}
          <div className="w-11 h-11 flex items-center justify-center pl-1">
            <img
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover ring-1 ring-primary-container/40"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdmLjtBNwIJtEQOocfIU0N_APECYR15f_hUYEohwQ6aZa_7MApa0u3DM4Gb1l34Gmay4zTM3zwkwAA_VE4yOsRQpF2JNCifbWlf3fTS_dX-pRwC5xTasGqJ5OKM0RJnw9jJ-MV6JVxJY7PQEJEgSdCGLQ2lcauJQaxxkq36eHbGNVG9ani_T99-vrFlw40HTfVtLXh0meVSxfilt0WyxFFcQtt2Yo94nLBs1Ack74"
            />
          </div>
        </div>

      </div>
    </header>
  );
}
