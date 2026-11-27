const { readDB } = require('../config/db');

exports.validatePromo = (req, res, next) => {
  try {
    const { code, cartSubtotal = 0 } = req.body;

    if (!code || typeof code !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'A valid promo code string is required.'
      });
    }

    const cleanCode = code.trim().toUpperCase();
    const db = readDB();
    const promo = db.promos[cleanCode];

    if (!promo || !promo.active) {
      return res.status(404).json({
        success: false,
        valid: false,
        message: 'Invalid, unrecognized, or expired promotional code.'
      });
    }

    let discountAmount = 0;
    if (promo.discountPercent) {
      discountAmount = Math.round(Number(cartSubtotal) * (promo.discountPercent / 100));
    }

    res.status(200).json({
      success: true,
      valid: true,
      code: cleanCode,
      label: promo.label,
      discountPercent: promo.discountPercent || 0,
      freeShipping: !!promo.freeShipping,
      discountAmount
    });
  } catch (error) {
    next(error);
  }
};
