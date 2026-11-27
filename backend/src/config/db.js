const fs = require('fs');
const path = require('path');
const { PRODUCTS, CATEGORIES, PROMO_CODES } = require('../data/seedData');

const DB_FILE = path.join(__dirname, '..', 'data', 'db.json');

// Ensure db directory and file exist
function initializeDB() {
  const dir = path.dirname(DB_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  if (!fs.existsSync(DB_FILE)) {
    const initialData = {
      products: PRODUCTS,
      categories: CATEGORIES,
      promos: PROMO_CODES,
      orders: [
        {
          orderId: "IC-894125",
          date: "Nov 27, 2026",
          status: "DISPATCH_CONFIRMED",
          items: [
            {
              productId: "vulcan-rack",
              name: "IRONCORE Vulcan Commercial Power Rack 3.0",
              sku: "IC-PR-3000",
              finish: "Matte Onyx Black",
              addons: [],
              quantity: 1,
              unitPrice: 84999
            }
          ],
          pricing: {
            subtotal: 84999,
            discount: 33999,
            gst: 9180,
            freight: 0,
            grandTotal: 51000
          },
          shippingAddress: {
            name: "Barbarian Strength Club • Bay #4",
            street: "Plot 42, Heavy Industrial Estate, Hinjewadi Phase 2",
            city: "Pune, Maharashtra",
            pincode: "411057"
          },
          transitSla: "3-5 Business Days (Air-Cushioned Pallet Drop)"
        }
      ],
      consultations: []
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf8');
  }
}

function readDB() {
  initializeDB();
  try {
    const content = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(content);
  } catch (err) {
    console.error("Error reading database:", err);
    return { products: PRODUCTS, categories: CATEGORIES, promos: PROMO_CODES, orders: [], consultations: [] };
  }
}

function writeDB(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error("Error writing database:", err);
    return false;
  }
}

module.exports = {
  readDB,
  writeDB,
  initializeDB
};
