import React, { createContext, useContext, useState, useEffect } from 'react';
import { PRODUCTS, PROMO_CODES, formatPrice } from '../data/products';
import { useToast } from './ToastContext';

const CartContext = createContext(null);

const CART_STORAGE_KEY = 'ironcore_cart_v1';
const WISHLIST_STORAGE_KEY = 'ironcore_wishlist_v1';

export function CartProvider({ children }) {
  const { showToast } = useToast();

  // Initialize cart from localStorage or defaults
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error("Failed to load cart from storage", e);
    }
    // Default initial items matching design specification
    const defaultProduct = PRODUCTS.find(p => p.id === 'vulcan-rack') || PRODUCTS[0];
    return [
      {
        uniqueKey: 'vulcan-rack-default',
        productId: defaultProduct.id,
        name: defaultProduct.name,
        sku: defaultProduct.sku,
        basePrice: defaultProduct.price,
        unitPrice: defaultProduct.price,
        image: defaultProduct.images[0],
        finish: 'Matte Onyx Black',
        addons: [],
        quantity: 1
      }
    ];
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error("Failed to load wishlist", e);
    }
    return ['vulcan-rack'];
  });

  const [promoCode, setPromoCode] = useState('IRONPRO'); // default promotional code applied

  // Persist cart
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error("Failed to save cart", e);
    }
  }, [cart]);

  // Persist wishlist
  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch (e) {
      console.error("Failed to save wishlist", e);
    }
  }, [wishlist]);

  const addToCart = (product, quantity = 1, finish = null, selectedAddons = []) => {
    const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
    const unitPrice = product.price + addonsTotal;
    const chosenFinish = finish || (product.finishes && product.finishes[0]?.name) || 'Standard';
    
    // Create unique key based on id, finish, and addons
    const addonKey = selectedAddons.map(a => a.id).sort().join('-');
    const uniqueKey = `${product.id}-${chosenFinish}-${addonKey}`;

    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.uniqueKey === uniqueKey);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prev,
          {
            uniqueKey,
            productId: product.id,
            name: product.name,
            sku: product.sku,
            basePrice: product.price,
            unitPrice,
            image: product.images[0],
            finish: chosenFinish,
            addons: selectedAddons,
            quantity
          }
        ];
      }
    });

    showToast(
      'Item Added To Bag',
      `${product.name.slice(0, 30)}... • ${formatPrice(unitPrice)}`,
      'shopping_bag'
    );
  };

  const updateQuantity = (uniqueKey, delta) => {
    setCart(prev => {
      return prev
        .map(item => {
          if (item.uniqueKey === uniqueKey) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  const removeFromCart = (uniqueKey) => {
    setCart(prev => prev.filter(item => item.uniqueKey !== uniqueKey));
    showToast('Equipment Removed', 'Unit removed from dispatch bag', 'delete_outline');
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId) => {
    setWishlist(prev => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from Wishlist', null, 'favorite_border');
        return prev.filter(id => id !== productId);
      } else {
        showToast('Saved to Heavy-Duty Wishlist', null, 'favorite');
        return [...prev, productId];
      }
    });
  };

  const applyPromo = (code) => {
    const clean = code.trim().toUpperCase();
    if (PROMO_CODES[clean]) {
      setPromoCode(clean);
      showToast(`Promo Applied: ${clean}`, PROMO_CODES[clean].label, 'local_offer');
      return { success: true, message: PROMO_CODES[clean].label };
    }
    return { success: false, message: 'Invalid or expired promotional authorization code' };
  };

  const removePromo = () => {
    setPromoCode(null);
  };

  // Calculations
  const totalUnits = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
  
  let discountAmount = 0;
  if (promoCode && PROMO_CODES[promoCode]?.discountPercent) {
    discountAmount = Math.round(subtotal * (PROMO_CODES[promoCode].discountPercent / 100));
  }

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const gstAmount = Math.round(discountedSubtotal * 0.18);
  const grandTotal = discountedSubtotal; // GST is included in price according to specification

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        promoCode,
        totalUnits,
        subtotal,
        discountAmount,
        gstAmount,
        grandTotal,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        applyPromo,
        removePromo
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
