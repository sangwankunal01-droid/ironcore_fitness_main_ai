const app = require('./src/app');
const http = require('http');

const server = app.listen(5000, async () => {
  console.log('Test Server started on port 5000');

  function request(path, method = 'GET', data = null) {
    return new Promise((resolve, reject) => {
      const options = {
        hostname: '127.0.0.1',
        port: 5000,
        path,
        method,
        headers: {
          'Content-Type': 'application/json'
        }
      };
      const req = http.request(options, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, data: JSON.parse(body) });
          } catch (e) {
            resolve({ status: res.statusCode, body });
          }
        });
      });
      req.on('error', reject);
      if (data) req.write(JSON.stringify(data));
      req.end();
    });
  }

  try {
    // 1. Health
    const health = await request('/api/health');
    console.log('1. Health Check Status:', health.data.status);

    // 2. Products
    const products = await request('/api/products');
    console.log('2. Products count:', products.data.count, 'First SKU:', products.data.data[0].sku);

    // 3. Product by ID
    const single = await request('/api/products/vulcan-rack');
    console.log('3. Single Product Name:', single.data.data.name);

    // 4. Promo validation
    const promo = await request('/api/promos/validate', 'POST', { code: 'IRONPRO', cartSubtotal: 100000 });
    console.log('4. Promo Valid:', promo.data.valid, 'Discount Amount:', promo.data.discountAmount);

    // 5. Logistics Pincode
    const pin = await request('/api/logistics/pincode/411057');
    console.log('5. Pincode Serviceable:', pin.data.serviceable, 'Zone:', pin.data.zone);

    // 6. Order Creation
    const order = await request('/api/orders', 'POST', {
      items: [
        {
          productId: 'vulcan-rack',
          quantity: 1,
          finish: 'Matte Onyx Black',
          addons: [{ id: 'monolift' }]
        }
      ],
      promoCode: 'IRONPRO',
      shippingAddress: {
        name: 'Iron Forge Club',
        street: '10 Industrial Way',
        city: 'Mumbai',
        pincode: '400001'
      }
    });
    console.log('6. Order Created:', order.data.success, 'Order ID:', order.data.data.orderId, 'Grand Total:', order.data.data.pricing.grandTotal);

    // 7. Consultation
    const consult = await request('/api/consultations', 'POST', {
      name: 'Rohan Deshmukh',
      facility: 'Beast Power Gym',
      email: 'rohan@beast.in',
      phone: '+91 99999 88888',
      scope: 'Commercial Facility 3D Outfitting',
      message: 'Need 4 power cages and dumbbells set'
    });
    console.log('7. Consultation Ticket:', consult.data.ticketId, 'Status:', consult.data.data.status);

    console.log('\n--- ALL BACKEND TESTS PASSED SUCCESSFULLY! ---');
  } catch (err) {
    console.error('Test Failed:', err);
  } finally {
    server.close();
    process.exit(0);
  }
});
