const pool = require('./src/db');

async function testConnection() {
  try {
    const result = await pool.query('SELECT COUNT(*) FROM providers');
    console.log('✓ Database connected successfully');
    console.log('✓ Providers count:', result.rows[0].count);
    process.exit(0);
  } catch (error) {
    console.error('✗ Database connection failed:', error.message);
    process.exit(1);
  }
}

testConnection();
