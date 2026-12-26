require('dotenv').config();
const express = require('express');
const cors = require('cors');
const providersRouter = require('./routes/providers');

const app = express();
const PORT = process.env.PORT || 5000;

// CORS configuration - allow CLIENT_URL in production, or all origins in development
const corsOptions = {
  origin: process.env.CLIENT_URL || '*',
  optionsSuccessStatus: 200
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());

// Root route - API info
app.get('/', (req, res) => {
  res.json({
    name: 'Service Providers Directory API',
    version: '1.0.0',
    status: 'running',
    endpoints: {
      providers: '/api/providers',
      categories: '/api/categories',
      cities: '/api/cities',
      health: '/api/health',
      test: '/api/test'
    },
    frontend: 'https://service-providers-directory.vercel.app',
    documentation: 'https://github.com/augustusfrancis/service-providers-directory'
  });
});

// Routes
app.use('/api/providers', providersRouter);

// GET /api/categories
app.get('/api/categories', async (req, res, next) => {
  const pool = require('./db');
  try {
    const result = await pool.query(
      'SELECT DISTINCT category FROM providers ORDER BY category'
    );
    const categories = result.rows.map(row => row.category);
    res.json({ data: categories });
  } catch (error) {
    next(error);
  }
});

// GET /api/cities
app.get('/api/cities', async (req, res, next) => {
  const pool = require('./db');
  try {
    const result = await pool.query(
      'SELECT DISTINCT city FROM providers ORDER BY city'
    );
    const cities = result.rows.map(row => row.city);
    res.json({ data: cities });
  } catch (error) {
    next(error);
  }
});

// Health check endpoint - responds immediately without database query
// This helps wake up the server on Render's free tier
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'API is working' });
});

// 404 handler - must be after all routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler - must be last
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
