import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../data/products';

export default function OrderSuccess() {
  const order = useMemo(() => {
    try {
      const saved = sessionStorage.getItem('ironcore_last_order');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return {
      orderId: 'IC-894125',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      totalPaid: 117998,
      itemCount: 3
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center w-full px-gutter-mobile py-16 text-center text-on-surface">
      <div className="max-w-md w-full p-8 rounded-xl bg-surface-container-low border border-primary-container/40 shadow-2xl flex flex-col items-center">
        
        <div className="w-16 h-16 rounded-full bg-primary-container/20 flex items-center justify-center text-primary-container mb-4">
          <span className="material-symbols-outlined text-[36px]">check_circle</span>
        </div>

        <span className="font-label-mono-sm text-xs text-primary-container uppercase font-bold tracking-widest">
          Transaction Authorized
        </span>
        <h2 className="font-headline-sm text-3xl uppercase text-on-surface font-extrabold mt-1">
          DISPATCH ORDER CONFIRMED!
        </h2>
        
        <p className="font-body-sm text-xs text-on-surface-variant mt-2 leading-relaxed">
          Your heavy-duty gear has been assigned to our priority logistical lane. A certified factory technician will coordinate palletized drop & on-site assembly.
        </p>

        {/* Receipt Details */}
        <div className="w-full p-4 mt-6 rounded bg-surface-container text-left font-label-mono-sm text-xs flex flex-col gap-2 border border-white/5">
          <div className="flex justify-between">
            <span className="text-on-surface-variant">Order Telemetry ID:</span>
            <span className="text-primary font-bold">{order.orderId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-on-surface-variant">Date:</span>
            <span className="text-on-surface">{order.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-on-surface-variant">Total Paid:</span>
            <span className="text-primary font-bold">{formatPrice(order.totalPaid)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-on-surface-variant">Transit SLA:</span>
            <span className="text-on-surface">3-5 Business Days (Air-Cushioned)</span>
          </div>
        </div>

        <div className="flex gap-3 w-full mt-6">
          <button
            onClick={() => window.print()}
            className="flex-1 py-3 bg-surface-container-high hover:bg-surface-container-highest text-on-surface rounded font-label-mono-sm text-xs uppercase font-bold transition-all"
          >
            Print Receipt
          </button>
          <Link
            to="/shop"
            className="flex-1 py-3 bg-primary-container hover:bg-secondary-container text-on-primary-container rounded font-headline-sm text-base uppercase tracking-wider font-bold transition-all flex items-center justify-center"
          >
            Continue Gear Matrix
          </Link>
        </div>

      </div>
    </div>
  );
}
