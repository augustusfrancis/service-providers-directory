const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/providers - return all providers with optional filters
router.get('/', async (req, res, next) => {
  try {
    const { category, search, city } = req.query;
    
    let query = 'SELECT * FROM providers';
    const params = [];
    const conditions = [];
    
    // Add category filter if provided
    if (category) {
      conditions.push(`category = $${params.length + 1}`);
      params.push(category);
    }
    
    // Add city filter if provided
    if (city) {
      conditions.push(`city = $${params.length + 1}`);
      params.push(city);
    }
    
    // Add search filter if provided (name OR city, case-insensitive)
    if (search) {
      // Trim whitespace and escape SQL wildcards (% and _) to treat them as literal characters
      const trimmedSearch = search.trim();
      const escapedSearch = trimmedSearch.replace(/[%_]/g, '\\$&');
      conditions.push(`(name ILIKE $${params.length + 1} OR city ILIKE $${params.length + 1})`);
      params.push(`%${escapedSearch}%`);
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
