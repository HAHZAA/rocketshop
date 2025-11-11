import express from 'express';
import db from '../db.js';

const router = express.Router();

// GET all active users
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM users WHERE is_deleted = 0 ORDER BY name ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

// POST a new user
router.post('/', async (req, res) => {
  const { name, email, role, avatarUrl, phoneNumber } = req.body;
  const newUser = {
    id: `user_${Date.now()}`,
    name, email, role, avatarUrl, phoneNumber
  };

  try {
    await db.query('INSERT INTO users SET ?', newUser);
    const [createdUser] = await db.query('SELECT * FROM users WHERE id = ?', [newUser.id]);
    res.status(201).json(createdUser[0]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create user', details: err.message });
  }
});

// PUT (update) an existing user
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { name, email, role, avatarUrl, phoneNumber } = req.body;
    const updatedFields = { name, email, role, avatarUrl, phoneNumber };

    try {
        await db.query('UPDATE users SET ? WHERE id = ?', [updatedFields, id]);
        const [updatedUser] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
        res.json(updatedUser[0]);
    } catch (err) {
        res.status(500).json({ error: 'Failed to update user', details: err.message });
    }
});

// DELETE (soft delete) a user
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('UPDATE users SET is_deleted = 1, deleted_at = NOW() WHERE id = ?', [id]);
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete user', details: err.message });
    }
});

export default router;
