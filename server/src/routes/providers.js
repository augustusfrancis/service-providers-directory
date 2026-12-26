const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/providers - return all providers with optional filters
router.get('/', async (req, res, next) => {
  try {
    const { category, search } = req.query;
    
    let query = 'SELECT * FROM providers';
    const params = [];
    const conditions = [];
    
    // Add category filter if provided
    if (category) {
      conditions.push(`category = $${params.length + 1}`);
      params.push(category);
    }
    
    // Add search filter if provided (name OR city, case-insensitive)
    if (search) {
      conditions.push(`(name ILIKE $${params.length + 1} OR city ILIKE $${params.length + 1})`);
      params.push(`%${search}%`);
    }
    
    // Combine conditions with WHERE
    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }
    
    query += ' ORDER BY id';
    
    const result = await pool.query(query, params);
    res.json({ data: result.rows });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
