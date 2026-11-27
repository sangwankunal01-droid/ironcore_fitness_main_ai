const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

const productRoutes = require('./routes/productRoutes');
const promoRoutes = require('./routes/promoRoutes');
const pincodeRoutes = require('./routes/pincodeRoutes');
const orderRoutes = require('./routes/orderRoutes');
const consultationRoutes = require('./routes/consultationRoutes');

const app = express();

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// API Telemetry Health Check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ONLINE',
    service: 'IRONCORE Athletic Systems Commercial API',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Mounted Routes
app.use('/api/products', productRoutes);
app.use('/api/promos', promoRoutes);
app.use('/api/logistics/pincode', pincodeRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/consultations', consultationRoutes);

// Error Handling
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
