const express = require('express');
const connection = require('../config/database');
const authMiddleware = require('../middleware/auth');
const { executeQuery } = require('../utils/database');

const router = express.Router();

router.use(authMiddleware);

// Get all promotions
router.get('/', async (req, res) => {
  try {
    const { status, search } = req.query;
    let query = 'SELECT * FROM promotions WHERE 1=1';
    let params = [];

    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    if (search) {
      query += ' AND (title LIKE ? OR description LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm);
    }

    const promotions = await executeQuery(connection, query, params);
    res.json(promotions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch promotions' });
  }
});

// Get promotion by ID with associated vehicles
router.get('/:id', async (req, res) => {
  try {
    const promotions = await executeQuery(
      connection,
      'SELECT * FROM promotions WHERE id = ?',
      [req.params.id]
    );

    if (promotions.length === 0) {
      return res.status(404).json({ error: 'Promotion not found' });
    }

    const vehicles = await executeQuery(
      connection,
      `SELECT v.*, pv.performance FROM vehicles v
       JOIN promotion_vehicles pv ON v.id = pv.vehicle_id
       WHERE pv.promotion_id = ?`,
      [req.params.id]
    );

    res.json({
      ...promotions[0],
      vehicles
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch promotion' });
  }
});

// Create promotion
router.post('/', async (req, res) => {
  try {
    const { title, description, discount_type, discount_value, start_date, end_date } = req.body;

    if (!title || !discount_type || !discount_value || !start_date || !end_date) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }

    await executeQuery(
      connection,
      `INSERT INTO promotions (title, description, discount_type, discount_value, start_date, end_date, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [title, description, discount_type, discount_value, start_date, end_date, req.userId]
    );

    res.status(201).json({ message: 'Promotion created successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create promotion' });
  }
});

// Update promotion
router.put('/:id', async (req, res) => {
  try {
    const { title, description, discount_type, discount_value, start_date, end_date, status } = req.body;

    if (!title || !discount_type || !discount_value || !start_date || !end_date || !status) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }

    await executeQuery(
      connection,
      `UPDATE promotions SET title = ?, description = ?, discount_type = ?, discount_value = ?,
       start_date = ?, end_date = ?, status = ? WHERE id = ?`,
      [title, description, discount_type, discount_value, start_date, end_date, status, req.params.id]
    );

    res.json({ message: 'Promotion updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update promotion' });
  }
});

// Delete promotion
router.delete('/:id', async (req, res) => {
  try {
    await executeQuery(connection, 'DELETE FROM promotions WHERE id = ?', [req.params.id]);
    res.json({ message: 'Promotion deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete promotion' });
  }
});

module.exports = router;
