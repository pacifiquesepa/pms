const express = require('express');
const connection = require('../config/database');
const authMiddleware = require('../middleware/auth');
const { validateEmail, validatePhoneNumber } = require('../utils/validators');
const { executeQuery } = require('../utils/database');

const router = express.Router();

router.use(authMiddleware);

// Get all customers
router.get('/', async (req, res) => {
  try {
    const { status, search } = req.query;
    let query = 'SELECT * FROM customers WHERE 1=1';
    let params = [];

    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    if (search) {
      query += ' AND (first_name LIKE ? OR last_name LIKE ? OR email LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }

    const customers = await executeQuery(connection, query, params);
    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch customers' });
  }
});

// Get customer by ID
router.get('/:id', async (req, res) => {
  try {
    const customers = await executeQuery(
      connection,
      'SELECT * FROM customers WHERE id = ?',
      [req.params.id]
    );
    if (customers.length === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    res.json(customers[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch customer' });
  }
});

// Create customer
router.post('/', async (req, res) => {
  try {
    const { first_name, last_name, email, phone_number } = req.body;

    if (!first_name || !last_name || !email || !phone_number) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    if (!validatePhoneNumber(phone_number)) {
      return res.status(400).json({ error: 'Invalid phone number' });
    }

    await executeQuery(
      connection,
      'INSERT INTO customers (first_name, last_name, email, phone_number, created_by) VALUES (?, ?, ?, ?, ?)',
      [first_name, last_name, email, phone_number, req.userId]
    );

    res.status(201).json({ message: 'Customer created successfully' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Failed to create customer' });
  }
});

// Update customer
router.put('/:id', async (req, res) => {
  try {
    const { first_name, last_name, email, phone_number, status } = req.body;

    if (!first_name || !last_name || !email || !phone_number || !status) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    if (!validatePhoneNumber(phone_number)) {
      return res.status(400).json({ error: 'Invalid phone number' });
    }

    await executeQuery(
      connection,
      'UPDATE customers SET first_name = ?, last_name = ?, email = ?, phone_number = ?, status = ? WHERE id = ?',
      [first_name, last_name, email, phone_number, status, req.params.id]
    );

    res.json({ message: 'Customer updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update customer' });
  }
});

// Delete customer
router.delete('/:id', async (req, res) => {
  try {
    await executeQuery(connection, 'DELETE FROM customers WHERE id = ?', [req.params.id]);
    res.json({ message: 'Customer deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete customer' });
  }
});

module.exports = router;
