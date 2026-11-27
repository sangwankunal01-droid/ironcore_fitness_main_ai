import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';
import { useToast } from '../context/ToastContext';
import { createOrder, validatePromoCode } from '../api/client';

export default function Cart() {
  const {
    cart,
    totalUnits,
    subtotal,
    discountAmount,
    gstAmount,
    grandTotal,
    updateQuantity,
    removeFromCart,
    promoCode,
    applyPromo,
    removePromo,
    clearCart
  } = useCart();

  const { showToast } = useToast();
  const navigate = useNavigate();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [address, setAddress] = useState({
    name: 'Barbarian Strength Club • Bay #4',
    street: 'Plot 42, Heavy Industrial Estate, Hinjewadi Phase 2',
    city: 'Pune, Maharashtra',
    pincode: '411057'
  });

  const handleApplyPromo = async () => {
    if (!promoInput.trim()) return;
    try {
      const res = await validatePromoCode(promoInput, subtotal);
      if (res.valid) {
        applyPromo(promoInput);
        setPromoError('');
        setPromoInput('');
      } else {
        setPromoError(res.message || 'Invalid promotional code');
      }
    } catch (e) {
      const res = applyPromo(promoInput);
      if (!res.success) setPromoError(res.message);
    }
  };

  const handleTriggerCheckout = async () => {
    if (cart.length === 0) {
      showToast('Bag is empty', 'Add equipment from shop before checkout', 'error');
      return;
    }

    setIsProcessing(true);
    showToast('Authorizing Commercial Transaction...', 'Connecting 256-Bit SSL Gateway', 'bolt');

    try {
      const orderPayload = {
        items: cart.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          finish: item.finish,
          addons: item.addons
        })),
        promoCode: promoCode || null,
        shippingAddress: address
      };

      const serverOrder = await createOrder(orderPayload);
      
      const orderMeta = {
        orderId: serverOrder.orderId || `IC-${Math.floor(100000 + Math.random() * 900000)}`,
        date: serverOrder.date || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        totalPaid: serverOrder.pricing?.grandTotal || grandTotal,
        address,
        itemCount: totalUnits
      };
      
      sessionStorage.setItem('ironcore_last_order', JSON.stringify(orderMeta));
      clearCart();
      setIsProcessing(false);
      navigate('/order-success');
    } catch (err) {
      setIsProcessing(false);
      showToast('Checkout Error', err.message, 'error');
    }
  };

  return (
    <div className="flex flex-col w-full pb-28 text-on-surface">
      
      {/* Free Freight Status Progress Meter */}
      <section className="px-gutter-mobile md:px-12 py-3 bg-surface-container-low border-b border-white/5">
        <div className="max-w-4xl mx-auto p-3.5 rounded-lg bg-surface-container border border-primary-container/20">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5 text-primary-container">
              <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                local_shipping
              </span>
              <span className="font-label-mono-sm text-xs uppercase tracking-wider text-on-surface font-semibold">
                Freight Milestone Status
              </span>
            </div>
            <span className="font-label-mono-sm text-xs text-primary-container font-bold">100% UNLOCKED</span>
          </div>
          <div className="w-full h-2 rounded bg-surface-container-highest overflow-hidden mb-1.5">
            <div className="h-full bg-gradient-to-r from-secondary-container to-primary-container w-full"></div>
          </div>
          <div className="flex items-center gap-1.5 text-on-surface text-xs font-body-sm">
            <span className="material-symbols-outlined text-primary-container text-[16px]">celebration</span>
            <span>
              <strong className="text-primary font-bold">Unlocked:</strong> Free Heavy Freight & On-Site Precision Assembly Across India!
            </span>
          </div>
        </div>
      </section>

      {/* Cart Headline */}
      <section className="max-w-4xl mx-auto w-full px-gutter-mobile md:px-12 pt-6 pb-2 flex items-baseline justify-between">
        <div>
          <span className="font-label-mono-sm text-xs text-primary-container uppercase tracking-widest font-bold">
            Cart Telemetry
          </span>
          <h1 className="font-headline-sm text-3xl uppercase text-on-surface font-extrabold tracking-tight">
            Your Equipment Bag
          </h1>
        </div>
        <span className="px-2.5 py-0.5 rounded bg-surface-container-high text-primary font-label-mono-sm text-xs uppercase font-bold border border-white/5">
          {totalUnits} Units
        </span>
      </section>

      {/* Cart Items List Container */}
      <section className="max-w-4xl mx-auto w-full px-gutter-mobile md:px-12 py-3 flex flex-col gap-3">
        {cart.length === 0 ? (
          <div className="py-16 text-center flex flex-col items-center justify-center bg-surface-container-low rounded-lg border border-white/5 p-8">
            <span className="material-symbols-outlined text-[54px] text-on-surface-variant/40 mb-2">
              shopping_bag
            </span>
            <h2 className="font-headline-sm text-2xl uppercase text-on-surface font-bold">
              Your Equipment Bag is Empty
            </h2>
            <p className="font-body-sm text-sm text-on-surface-variant max-w-sm mt-1">
              Calibrated Olympic steel, power cages, and heavy dumbbells are waiting in our shop.
            </p>
            <Link
              to="/shop"
              className="mt-4 px-6 py-3 bg-primary-container hover:bg-secondary-container text-on-primary-container rounded font-headline-sm text-base uppercase tracking-wider font-bold transition-all chamfer-btn"
            >
              Explore Equipment Catalog
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {cart.map(item => (
              <div
                key={item.uniqueKey}
                className="p-4 rounded-xl bg-surface-container-low border border-white/5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-lg object-cover bg-surface-container-lowest flex-shrink-0"
                  />
                  <div>
                    <span className="font-label-mono-sm text-[10px] text-primary-container font-bold uppercase">
                      {item.sku}
                    </span>
                    <h3 className="font-headline-sm text-lg uppercase text-on-surface font-bold leading-tight">
                      {item.name}
                    </h3>
                    <div className="flex flex-wrap gap-2 text-xs text-on-surface-variant font-label-mono-sm mt-1">
                      <span>Finish: <strong className="text-on-surface">{item.finish}</strong></span>
                      {item.addons && item.addons.length > 0 && (
                        <span>• Addons: <strong className="text-primary">{item.addons.length} Included</strong></span>
                      )}
                    </div>
                    <span className="font-headline-sm text-lg text-primary-container font-extrabold block mt-1">
                      {formatPrice(item.unitPrice)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/5">
                  {/* Quantity Stepper */}
                  <div className="flex items-center bg-surface-container rounded border border-white/10 px-1 py-0.5">
                    <button
                      onClick={() => updateQuantity(item.uniqueKey, -1)}
                      className="w-8 h-8 flex items-center justify-center text-on-surface hover:text-primary"
                    >
                      <span className="material-symbols-outlined text-[16px]">remove</span>
                    </button>
                    <span className="font-label-mono-sm text-sm font-bold px-2">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.uniqueKey, 1)}
                      className="w-8 h-8 flex items-center justify-center text-on-surface hover:text-primary"
                    >
                      <span className="material-symbols-outlined text-[16px]">add</span>
                    </button>
                  </div>

                  <span className="font-headline-sm text-xl font-bold text-on-surface min-w-[90px] text-right">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </span>

                  <button
                    onClick={() => removeFromCart(item.uniqueKey)}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-surface-container"
                    title="Remove equipment"
                  >
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Financial Calculation & Checkout Section */}
      {cart.length > 0 && (
        <section className="max-w-4xl mx-auto w-full px-gutter-mobile md:px-12 py-4 flex flex-col gap-4">
          
          {/* Promo Coupon Input */}
          <div className="p-4 rounded-lg bg-surface-container-low border border-white/5">
            <span className="font-headline-sm text-sm uppercase text-on-surface font-bold block mb-2">
              Deploy Promotional Code
            </span>
            <div className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={e => setPromoInput(e.target.value)}
                placeholder="e.g. IRONPRO"
                className="flex-1 h-10 px-3 bg-surface-container text-on-surface font-label-mono-sm text-sm uppercase rounded border border-white/10 focus:outline-none focus:border-primary-container"
              />
              <button
                onClick={handleApplyPromo}
                className="px-5 bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-label-mono-sm text-xs uppercase font-bold rounded transition-colors"
              >
                Apply
              </button>
            </div>
            {promoCode && (
              <div className="mt-2 flex items-center justify-between text-xs font-label-mono-sm text-primary">
                <span>Active Authorization Code: <strong>{promoCode}</strong> (40% OFF Applied)</span>
                <button onClick={removePromo} className="underline text-on-surface-variant hover:text-error">
                  Remove
                </button>
              </div>
            )}
            {promoError && (
              <span className="font-label-mono-sm text-xs text-error mt-1.5 block">
                {promoError}
              </span>
            )}
          </div>

          {/* Dispatch Address Card */}
          <div className="p-4 rounded-lg bg-surface-container-low border border-white/5 flex items-start justify-between">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary-container text-[22px] mt-0.5">location_on</span>
              <div>
                <span className="font-label-mono-sm text-xs text-primary-container uppercase font-bold">
                  Delivery & Rigging Address
                </span>
                <h4 className="font-headline-sm text-base uppercase text-on-surface font-bold mt-0.5">
                  {address.name}
                </h4>
                <p className="font-body-sm text-xs text-on-surface-variant">
                  {address.street}, {address.city} - {address.pincode}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsAddressModalOpen(true)}
              className="text-primary font-label-mono-sm text-xs uppercase hover:underline"
            >
              Change
            </button>
          </div>

          {/* Order Breakdown Table */}
          <div className="p-4 rounded-lg bg-surface-container-low border border-white/5 flex flex-col gap-2 font-label-mono-sm text-xs">
            <div className="flex justify-between text-on-surface-variant">
              <span>Machined Subtotal</span>
              <span className="text-on-surface font-semibold">{formatPrice(subtotal)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-primary font-semibold">
                <span>Special Promotional Discount (40% DROP)</span>
                <span>-{formatPrice(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-on-surface-variant">
              <span>GST Included (18%)</span>
              <span className="text-on-surface font-semibold">{formatPrice(gstAmount)}</span>
            </div>
            <div className="flex justify-between text-on-surface-variant">
              <span>Heavy Freight & Assembly</span>
              <span className="text-primary font-semibold">FREE (PROMO UNLOCKED)</span>
            </div>
            <div className="pt-2 border-t border-white/10 flex justify-between items-baseline">
              <span className="font-headline-sm text-base uppercase text-on-surface font-bold">
                Grand Total Payable
              </span>
              <span className="font-headline-sm text-2xl text-primary-container font-extrabold">
                {formatPrice(grandTotal)}
              </span>
            </div>
          </div>

          {/* Sticky Execution Button */}
          <div className="pt-2">
            <button
              disabled={isProcessing}
              onClick={handleTriggerCheckout}
              className="w-full py-4 rounded bg-primary-container hover:bg-secondary-container text-on-primary-container font-headline-sm text-xl uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-primary-container/30 active:scale-[0.98] transition-all font-extrabold chamfer-btn disabled:opacity-60"
            >
              {isProcessing ? (
                <>
                  <span className="material-symbols-outlined text-[24px] animate-spin">refresh</span>
                  <span>AUTHORIZING TRANSACTION...</span>
                </>
              ) : (
                <>
                  <span>PLACE ORDER & PAY</span>
                  <span className="material-symbols-outlined text-[24px]">bolt</span>
                </>
              )}
            </button>
            <div className="flex items-center justify-center gap-1 text-on-surface-variant text-[11px] font-label-mono-sm uppercase mt-2">
              <span className="material-symbols-outlined text-[14px] text-primary">security</span>
              <span>256-Bit SSL Encrypted Commercial Transaction • Dispatch Scheduled in 24h</span>
            </div>
          </div>

        </section>
      )}

      {/* Address Edit Modal */}
      {isAddressModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setIsAddressModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-surface-container p-6 rounded-xl border border-white/10 shadow-2xl flex flex-col gap-4"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-headline-sm text-xl uppercase font-bold text-on-surface">
                Delivery & Rigging Address
              </h3>
              <button
                onClick={() => setIsAddressModalOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <div className="flex flex-col gap-3 font-label-mono-sm text-xs">
              <div>
                <label className="text-on-surface-variant uppercase block mb-1">Facility Name</label>
                <input
                  type="text"
                  value={address.name}
                  onChange={e => setAddress({ ...address, name: e.target.value })}
                  className="w-full h-10 px-3 bg-surface-container-high rounded text-on-surface border border-white/10 focus:outline-none focus:border-primary-container"
                />
              </div>
              <div>
                <label className="text-on-surface-variant uppercase block mb-1">Street Address</label>
                <input
                  type="text"
                  value={address.street}
                  onChange={e => setAddress({ ...address, street: e.target.value })}
                  className="w-full h-10 px-3 bg-surface-container-high rounded text-on-surface border border-white/10 focus:outline-none focus:border-primary-container"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-on-surface-variant uppercase block mb-1">City & State</label>
                  <input
                    type="text"
                    value={address.city}
                    onChange={e => setAddress({ ...address, city: e.target.value })}
                    className="w-full h-10 px-3 bg-surface-container-high rounded text-on-surface border border-white/10 focus:outline-none focus:border-primary-container"
                  />
                </div>
                <div>
                  <label className="text-on-surface-variant uppercase block mb-1">Pincode</label>
                  <input
                    type="text"
                    value={address.pincode}
                    onChange={e => setAddress({ ...address, pincode: e.target.value })}
                    className="w-full h-10 px-3 bg-surface-container-high rounded text-on-surface border border-white/10 focus:outline-none focus:border-primary-container"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setIsAddressModalOpen(false);
                showToast('Address Updated', 'Dispatch routing calibrated', 'check_circle');
              }}
              className="w-full py-3 bg-primary-container hover:bg-secondary-container text-on-primary-container font-headline-sm text-base uppercase font-bold rounded chamfer-btn transition-all mt-2"
            >
              Confirm Address
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
