require('dotenv').config();
const express = require('express');
const cors = require('cors');
const providersRouter = require('./routes/providers');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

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
