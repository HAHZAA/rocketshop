import express from 'express';
import db from '../db.js';
import { safeJsonParse } from '../utils.js';

const router = express.Router();

const parseCustomer = (customer) => {
    if (!customer) return null;
    return {
        ...customer,
        attribution: safeJsonParse(customer.attribution, null),
    };
};

// GET all active customers
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM customers WHERE is_deleted = 0 ORDER BY created_at DESC');
    res.json(rows.map(parseCustomer));
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

// POST a new customer
router.post('/', async (req, res) => {
  const { name, email, phoneNumber, totalSpent, joinDate, avatarUrl, attribution } = req.body;
  const newCustomer = {
    id: `cust_${Date.now()}`,
    name, email, phoneNumber, totalSpent, joinDate, avatarUrl,
    attribution: JSON.stringify(attribution),
  };

  try {
    await db.query('INSERT INTO customers SET ?', newCustomer);
    const [createdCustomer] = await db.query('SELECT * FROM customers WHERE id = ?', [newCustomer.id]);
    res.status(201).json(parseCustomer(createdCustomer[0]));
  } catch (err) {
    res.status(500).json({ error: 'Failed to create customer', details: err.message });
  }
});

// PUT (update) an existing customer
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { name, email, phoneNumber, avatarUrl, attribution } = req.body;
    
    const updatedFields = { 
        name, email, phoneNumber, avatarUrl,
        attribution: JSON.stringify(attribution)
    };

    try {
        await db.query('UPDATE customers SET ? WHERE id = ?', [updatedFields, id]);
        const [updatedCustomer] = await db.query('SELECT * FROM customers WHERE id = ?', [id]);
        res.json(parseCustomer(updatedCustomer[0]));
    } catch (err) {
        res.status(500).json({ error: 'Failed to update customer', details: err.message });
    }
});

// DELETE (soft delete) a customer
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('UPDATE customers SET is_deleted = 1, deleted_at = NOW() WHERE id = ?', [id]);
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete customer', details: err.message });
    }
});

export default router;
