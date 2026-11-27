require('dotenv').config();
const app = require('./src/app');
const { initializeDB } = require('./src/config/db');

const PORT = process.env.PORT || 5000;

// Initialize file-based database store
initializeDB();

app.listen(PORT, () => {
  console.log(`\n=============================================================`);
  console.log(`  IRONCORE FITNESS - Precision Backend REST API`);
  console.log(`  Telemetry Server Live at: http://localhost:${PORT}`);
  console.log(`  Health Check: http://localhost:${PORT}/api/health`);
  console.log(`  Catalog API:  http://localhost:${PORT}/api/products`);
  console.log(`=============================================================\n`);
});
