const express = require('express');
const connection = require('../config/database');
const authMiddleware = require('../middleware/auth');
const { executeQuery } = require('../utils/database');

const router = express.Router();

router.use(authMiddleware);

// Get all promotion-vehicle associations
router.get('/', async (req, res) => {
  try {
    const query = `SELECT pv.*, p.title, p.discount_type, p.discount_value, 
                   v.plate_number, v.brand, v.model
                   FROM promotion_vehicles pv
                   JOIN promotions p ON pv.promotion_id = p.id
                   JOIN vehicles v ON pv.vehicle_id = v.id`;
    const results = await executeQuery(connection, query);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch promotion-vehicle associations' });
  }
});

// Get promotion-vehicle by ID
router.get('/:id', async (req, res) => {
  try {
    const query = `SELECT pv.*, p.title, p.discount_type, p.discount_value, 
                   v.plate_number, v.brand, v.model
                   FROM promotion_vehicles pv
                   JOIN promotions p ON pv.promotion_id = p.id
                   JOIN vehicles v ON pv.vehicle_id = v.id
                   WHERE pv.id = ?`;
    const results = await executeQuery(connection, query, [req.params.id]);
    
    if (results.length === 0) {
      return res.status(404).json({ error: 'Association not found' });
    }
    
    res.json(results[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch association' });
  }
});

// Create promotion-vehicle association
router.post('/', async (req, res) => {
  try {
    const { promotion_id, vehicle_id, performance } = req.body;

    if (!promotion_id || !vehicle_id) {
      return res.status(400).json({ error: 'Promotion ID and Vehicle ID are required' });
    }

    await executeQuery(
      connection,
      'INSERT INTO promotion_vehicles (promotion_id, vehicle_id, performance) VALUES (?, ?, ?)',
      [promotion_id, vehicle_id, performance || null]
    );

    res.status(201).json({ message: 'Association created successfully' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'This promotion is already associated with this vehicle' });
    }
    res.status(500).json({ error: 'Failed to create association' });
  }
});

// Update promotion-vehicle association
router.put('/:id', async (req, res) => {
  try {
    const { performance } = req.body;

    await executeQuery(
      connection,
      'UPDATE promotion_vehicles SET performance = ? WHERE id = ?',
      [performance, req.params.id]
    );

    res.json({ message: 'Association updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update association' });
  }
});

// Delete promotion-vehicle association
router.delete('/:id', async (req, res) => {
  try {
    await executeQuery(connection, 'DELETE FROM promotion_vehicles WHERE id = ?', [req.params.id]);
    res.json({ message: 'Association deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete association' });
  }
});

module.exports = router;
