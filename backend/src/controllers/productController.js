const { readDB } = require('../config/db');

exports.getAllProducts = (req, res, next) => {
  try {
    const db = readDB();
    let products = [...db.products];
    const { category, search, maxPrice, series, gauge, sort } = req.query;

    // Filter by category
    if (category && category !== 'all') {
      products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    // Filter by maxPrice
    if (maxPrice && !isNaN(Number(maxPrice))) {
      products = products.filter(p => p.price <= Number(maxPrice));
    }

    // Filter by series
    if (series && series !== 'all') {
      products = products.filter(p => p.series && p.series.toLowerCase() === series.toLowerCase());
    }

    // Filter by steel gauge
    if (gauge === '11ga') {
      products = products.filter(p => p.steelCaliber && p.steelCaliber.includes('11-Gauge'));
    } else if (gauge === 'cast') {
      products = products.filter(p => p.steelCaliber && p.steelCaliber.includes('Cast Iron'));
    }

    // Text search
    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      products = products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.steelCaliber.toLowerCase().includes(q) ||
        (p.shortDesc && p.shortDesc.toLowerCase().includes(q))
      );
    }

    // Sorting
    if (sort === 'asc') {
      products.sort((a, b) => a.price - b.price);
    } else if (sort === 'desc') {
      products.sort((a, b) => b.price - a.price);
    } else if (sort === 'disc') {
      products.sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0));
    } else {
      // Default: popularity / rating
      products.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    next(error);
  }
};

exports.getProductById = (req, res, next) => {
  try {
    const { id } = req.params;
    const db = readDB();
    const product = db.products.find(
      p => p.id.toLowerCase() === id.toLowerCase() || p.sku.toLowerCase() === id.toLowerCase()
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Equipment with identifier '${id}' not found in catalog.`
      });
    }

    res.status(200).json({
      success: true,
      data: product
    });
  } catch (error) {
    next(error);
  }
};

exports.getCategories = (req, res, next) => {
  try {
    const db = readDB();
    const categoriesWithCount = db.categories.map(cat => {
      const count = cat.id === 'all'
        ? db.products.length
        : db.products.filter(p => p.category === cat.id).length;
      return {
        ...cat,
        productCount: count
      };
    });

    res.status(200).json({
      success: true,
      data: categoriesWithCount
    });
  } catch (error) {
    next(error);
  }
};
