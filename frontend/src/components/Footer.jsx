import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full px-gutter-mobile md:px-12 py-8 bg-surface-container-lowest border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-4 bg-surface-container-low rounded border border-white/5 flex flex-col items-center">
            <span className="material-symbols-outlined text-primary text-[28px] mb-1">verified_user</span>
            <span className="font-title-md text-base text-on-surface font-bold">10-Year Warranty</span>
            <span className="font-body-sm text-[11px] text-on-surface-variant mt-0.5">Structural Steel Guarantee</span>
          </div>
          <div className="p-4 bg-surface-container-low rounded border border-white/5 flex flex-col items-center">
            <span className="material-symbols-outlined text-primary text-[28px] mb-1">local_shipping</span>
            <span className="font-title-md text-base text-on-surface font-bold">Air-Cushioned Transit</span>
            <span className="font-body-sm text-[11px] text-on-surface-variant mt-0.5">Zero-Damage Palletized</span>
          </div>
          <div className="p-4 bg-surface-container-low rounded border border-white/5 flex flex-col items-center">
            <span className="material-symbols-outlined text-primary text-[28px] mb-1">handyman</span>
            <span className="font-title-md text-base text-on-surface font-bold">On-Site Assembly</span>
            <span className="font-body-sm text-[11px] text-on-surface-variant mt-0.5">Pan-India Technician Team</span>
          </div>
          <div className="p-4 bg-surface-container-low rounded border border-white/5 flex flex-col items-center">
            <span className="material-symbols-outlined text-primary text-[28px] mb-1">precision_manufacturing</span>
            <span className="font-title-md text-base text-on-surface font-bold">ASTM Certified</span>
            <span className="font-body-sm text-[11px] text-on-surface-variant mt-0.5">Laser-Cut Cold-Rolled Steel</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 mt-8 border-t border-white/5 text-on-surface-variant font-label-mono-sm text-xs">
          <div className="flex flex-wrap gap-4 uppercase tracking-wider">
            <Link to="/about" className="hover:text-primary transition-colors">
              Factory Standards
            </Link>
            <span>•</span>
            <Link to="/shop" className="hover:text-primary transition-colors">
              Catalog Matrix
            </Link>
            <span>•</span>
            <Link to="/about" className="hover:text-primary transition-colors">
              B2B Commercial Quotation
            </Link>
          </div>
          <p>© 2026 IRONCORE ATHLETIC SYSTEMS PVT. LTD. ALL RIGHTS RESERVED. BHARAT.</p>
        </div>
      </div>
    </footer>
  );
}
