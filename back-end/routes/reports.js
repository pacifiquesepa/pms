const express = require('express');
const connection = require('../config/database');
const authMiddleware = require('../middleware/auth');
const { executeQuery } = require('../utils/database');

const router = express.Router();

router.use(authMiddleware);

// Get all customers with their potential promotions (for interested vehicles)
router.get('/customers-promotions/all', async (req, res) => {
  try {
    const query = `
      SELECT 
        c.id as customer_id,
        c.first_name,
        c.last_name,
        c.email,
        c.phone_number,
        c.status as customer_status,
        v.id as vehicle_id,
        v.plate_number,
        v.brand,
        v.model,
        v.year,
        v.vehicle_type,
        p.id as promotion_id,
        p.title as promotion_title,
        p.discount_type,
        p.discount_value,
        p.start_date,
        p.end_date,
        pv.performance,
        p.status as promotion_status
      FROM customers c
      CROSS JOIN vehicles v
      LEFT JOIN promotion_vehicles pv ON v.id = pv.vehicle_id
      LEFT JOIN promotions p ON pv.promotion_id = p.id AND p.status = 'active'
      WHERE c.status = 'active'
      ORDER BY c.first_name, v.brand
    `;

    const results = await executeQuery(connection, query);
    res.json(results);
  } catch (error) {
    console.error('Report error:', error);
    res.status(500).json({ error: 'Failed to generate report' });
  }
});

// Get report filtered by vehicle type
router.get('/customers-promotions/by-vehicle-type', async (req, res) => {
  try {
    const { vehicleType } = req.query;

    if (!vehicleType) {
      return res.status(400).json({ error: 'Vehicle type is required' });
    }

    const query = `
      SELECT 
        c.id as customer_id,
        c.first_name,
        c.last_name,
        c.email,
        c.phone_number,
        v.id as vehicle_id,
        v.plate_number,
        v.brand,
        v.model,
        v.year,
        p.id as promotion_id,
        p.title as promotion_title,
        p.discount_type,
        p.discount_value,
        pv.performance
      FROM customers c
      CROSS JOIN vehicles v
      LEFT JOIN promotion_vehicles pv ON v.id = pv.vehicle_id
      LEFT JOIN promotions p ON pv.promotion_id = p.id AND p.status = 'active'
      WHERE c.status = 'active' AND v.vehicle_type = ?
      ORDER BY c.first_name, v.brand
    `;

    const results = await executeQuery(connection, query, [vehicleType]);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate report' });
  }
});

// Get report filtered by promotion
router.get('/customers-promotions/by-promotion/:promotionId', async (req, res) => {
  try {
    const { promotionId } = req.params;

    const query = `
      SELECT 
        c.id as customer_id,
        c.first_name,
        c.last_name,
        c.email,
        c.phone_number,
        v.id as vehicle_id,
        v.plate_number,
        v.brand,
        v.model,
        v.year,
        p.id as promotion_id,
        p.title as promotion_title,
        p.discount_type,
        p.discount_value,
        p.start_date,
        p.end_date,
        pv.performance,
        p.status as promotion_status
      FROM customers c
      CROSS JOIN vehicles v
      LEFT JOIN promotion_vehicles pv ON v.id = pv.vehicle_id AND pv.promotion_id = ?
      LEFT JOIN promotions p ON pv.promotion_id = p.id
      WHERE c.status = 'active' AND pv.promotion_id IS NOT NULL
      ORDER BY c.first_name, v.brand
    `;

    const results = await executeQuery(connection, query, [promotionId]);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate report' });
  }
});

// Get summary statistics
router.get('/summary/stats', async (req, res) => {
  try {
    const totalCustomers = await executeQuery(
      connection,
      'SELECT COUNT(*) as count FROM customers WHERE status = "active"'
    );

    const totalPromotions = await executeQuery(
      connection,
      'SELECT COUNT(*) as count FROM promotions WHERE status = "active"'
    );

    const totalVehicles = await executeQuery(
      connection,
      'SELECT COUNT(*) as count FROM vehicles WHERE status = "available"'
    );

    const promotionVehicleCount = await executeQuery(
      connection,
      'SELECT COUNT(*) as count FROM promotion_vehicles'
    );

    res.json({
      totalCustomers: totalCustomers[0].count,
      totalPromotions: totalPromotions[0].count,
      totalVehicles: totalVehicles[0].count,
      promotionVehicleAssociations: promotionVehicleCount[0].count
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate summary' });
  }
});

// Frontend routes (aliased for compatibility)
router.get('/customer-promotions', async (req, res) => {
  try {
    const query = `
      SELECT 
        c.id as customer_id, c.first_name, c.last_name, c.email, c.phone_number,
        v.id as vehicle_id, v.plate_number, v.brand, v.model,
        p.id as promotion_id, p.title, p.discount_type, p.discount_value
      FROM customers c
      CROSS JOIN vehicles v
      LEFT JOIN promotion_vehicles pv ON v.id = pv.vehicle_id
      LEFT JOIN promotions p ON pv.promotion_id = p.id
      WHERE c.status = 'active'
    `;
    const results = await executeQuery(connection, query);
    res.json({ data: results });
  } catch (error) {
    console.error('Report error:', error);
    res.status(500).json({ error: 'Failed to fetch report' });
  }
});

router.get('/vehicle-promotions', async (req, res) => {
  try {
    const query = `
      SELECT 
        v.id as vehicle_id, v.plate_number, v.brand, v.model, v.year, v.vehicle_type,
        p.id as promotion_id, p.title, p.discount_type, p.discount_value,
        pv.performance
      FROM vehicles v
      LEFT JOIN promotion_vehicles pv ON v.id = pv.vehicle_id
      LEFT JOIN promotions p ON pv.promotion_id = p.id
      WHERE v.status = 'available'
    `;
    const results = await executeQuery(connection, query);
    res.json({ data: results });
  } catch (error) {
    console.error('Report error:', error);
    res.status(500).json({ error: 'Failed to fetch report' });
  }
});

router.get('/promotion-performance', async (req, res) => {
  try {
    const query = `
      SELECT 
        p.id as promotion_id, p.title, p.discount_type, p.discount_value,
        p.start_date, p.end_date, p.status,
        COUNT(DISTINCT pv.vehicle_id) as vehicle_count,
        AVG(pv.performance) as avg_performance
      FROM promotions p
      LEFT JOIN promotion_vehicles pv ON p.id = pv.promotion_id
      GROUP BY p.id
    `;
    const results = await executeQuery(connection, query);
    res.json({ data: results });
  } catch (error) {
    console.error('Report error:', error);
    res.status(500).json({ error: 'Failed to fetch report' });
  }
});

router.get('/all-customers', async (req, res) => {
  try {
    const query = `
      SELECT id, first_name, last_name, email, phone_number, status, created_at
      FROM customers
      ORDER BY created_at DESC
    `;
    const results = await executeQuery(connection, query);
    res.json({ data: results });
  } catch (error) {
    console.error('Report error:', error);
    res.status(500).json({ error: 'Failed to fetch report' });
  }
});

router.get('/all-promotions', async (req, res) => {
  try {
    const query = `
      SELECT id, title, discount_type, discount_value, start_date, end_date, status, created_at
      FROM promotions
      ORDER BY created_at DESC
    `;
    const results = await executeQuery(connection, query);
    res.json({ data: results });
  } catch (error) {
    console.error('Report error:', error);
    res.status(500).json({ error: 'Failed to fetch report' });
  }
});

module.exports = router;
