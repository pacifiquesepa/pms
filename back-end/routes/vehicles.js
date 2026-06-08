const express = require('express');
const connection = require('../config/database');
const authMiddleware = require('../middleware/auth');
const { executeQuery } = require('../utils/database');

const router = express.Router();

router.use(authMiddleware);

// Get all vehicles
router.get('/', async (req, res) => {
  try {
    const { status, search } = req.query;
    let query = 'SELECT * FROM vehicles WHERE 1=1';
    let params = [];

    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    if (search) {
      query += ' AND (plate_number LIKE ? OR brand LIKE ? OR model LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }

    const vehicles = await executeQuery(connection, query, params);
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch vehicles' });
  }
});

// Get vehicle by ID
router.get('/:id', async (req, res) => {
  try {
    const vehicles = await executeQuery(
      connection,
      'SELECT * FROM vehicles WHERE id = ?',
      [req.params.id]
    );
    if (vehicles.length === 0) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }
    res.json(vehicles[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch vehicle' });
  }
});

// Create vehicle
router.post('/', async (req, res) => {
  try {
    const { plate_number, brand, model, year, vehicle_type, purchase_price } = req.body;

    if (!plate_number || !brand || !model || !year || !vehicle_type || !purchase_price) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    await executeQuery(
      connection,
      'INSERT INTO vehicles (plate_number, brand, model, year, vehicle_type, purchase_price, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [plate_number, brand, model, year, vehicle_type, purchase_price, req.userId]
    );

    res.status(201).json({ message: 'Vehicle created successfully' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'Plate number already exists' });
    }
    res.status(500).json({ error: 'Failed to create vehicle' });
  }
});

// Update vehicle
router.put('/:id', async (req, res) => {
  try {
    const { plate_number, brand, model, year, vehicle_type, purchase_price, status } = req.body;

    if (!plate_number || !brand || !model || !year || !vehicle_type || !purchase_price || !status) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    await executeQuery(
      connection,
      'UPDATE vehicles SET plate_number = ?, brand = ?, model = ?, year = ?, vehicle_type = ?, purchase_price = ?, status = ? WHERE id = ?',
      [plate_number, brand, model, year, vehicle_type, purchase_price, status, req.params.id]
    );

    res.json({ message: 'Vehicle updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update vehicle' });
  }
});

// Delete vehicle
router.delete('/:id', async (req, res) => {
  try {
    await executeQuery(connection, 'DELETE FROM vehicles WHERE id = ?', [req.params.id]);
    res.json({ message: 'Vehicle deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete vehicle' });
  }
});

module.exports = router;
