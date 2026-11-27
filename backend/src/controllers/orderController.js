const { readDB, writeDB } = require('../config/db');

exports.createOrder = (req, res, next) => {
  try {
    const { items, promoCode, shippingAddress } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Order must contain at least one equipment item.'
      });
    }

    const db = readDB();

    // Secure Server-side price calculation
    let calculatedSubtotal = 0;
    const validatedItems = [];

    for (const item of items) {
      const product = db.products.find(p => p.id === item.productId);
      if (!product) {
        return res.status(400).json({
          success: false,
          message: `Product '${item.productId}' not found in active catalog.`
        });
      }

      // Calculate add-ons price securely from catalog
      let addonsSum = 0;
      const validAddons = [];
      if (item.addons && Array.isArray(item.addons)) {
        for (const addonItem of item.addons) {
          const matchedAddon = product.availableAddons?.find(a => a.id === addonItem.id);
          if (matchedAddon) {
            addonsSum += matchedAddon.price;
            validAddons.push(matchedAddon);
          }
        }
      }

      const unitPrice = product.price + addonsSum;
      const quantity = Math.max(1, parseInt(item.quantity) || 1);
      calculatedSubtotal += unitPrice * quantity;

      validatedItems.push({
        productId: product.id,
        name: product.name,
        sku: product.sku,
        finish: item.finish || product.finishes?.[0]?.name || 'Standard',
        addons: validAddons,
        quantity,
        unitPrice,
        totalPrice: unitPrice * quantity,
        image: product.images[0]
      });
    }

    // Apply promo if valid
    let discountAmount = 0;
    let promoApplied = null;
    if (promoCode) {
      const cleanCode = promoCode.trim().toUpperCase();
      const promo = db.promos[cleanCode];
      if (promo && promo.active && promo.discountPercent) {
        discountAmount = Math.round(calculatedSubtotal * (promo.discountPercent / 100));
        promoApplied = { code: cleanCode, discountPercent: promo.discountPercent };
      }
    }

    const discountedSubtotal = Math.max(0, calculatedSubtotal - discountAmount);
    const gstAmount = Math.round(discountedSubtotal * 0.18);
    const grandTotal = discountedSubtotal; // GST is already factored into factory pricing

    // Generate unique telemetry Order ID
    const randomDigits = Math.floor(100000 + Math.random() * 900000);
    const orderId = `IC-${randomDigits}`;

    const newOrder = {
      orderId,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      createdAt: new Date().toISOString(),
      status: "DISPATCH_CONFIRMED",
      items: validatedItems,
      pricing: {
        subtotal: calculatedSubtotal,
        discount: discountAmount,
        promoApplied,
        gst: gstAmount,
        freight: 0,
        grandTotal
      },
      shippingAddress: shippingAddress || {
        name: "Barbarian Strength Club • Bay #4",
        street: "Plot 42, Heavy Industrial Estate, Hinjewadi Phase 2",
        city: "Pune, Maharashtra",
        pincode: "411057"
      },
      transitSla: "3-5 Business Days (Air-Cushioned Pallet Drop)",
      paymentStatus: "AUTHORIZED_256_BIT_SSL"
    };

    // Save to database
    db.orders.unshift(newOrder);
    writeDB(db);

    res.status(201).json({
      success: true,
      message: 'Commercial equipment dispatch order authorized successfully.',
      data: newOrder
    });
  } catch (error) {
    next(error);
  }
};

exports.getOrderById = (req, res, next) => {
  try {
    const { id } = req.params;
    const db = readDB();
    const order = db.orders.find(o => o.orderId.toLowerCase() === id.toLowerCase());

    if (!order) {
      return res.status(404).json({
        success: false,
        message: `Order telemetry '${id}' not found.`
      });
    }

    res.status(200).json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
};

exports.getAllOrders = (req, res, next) => {
  try {
    const db = readDB();
    res.status(200).json({
      success: true,
      count: db.orders.length,
      data: db.orders
    });
  } catch (error) {
    next(error);
  }
};
