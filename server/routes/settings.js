import express from 'express';
import db from '../db.js';
import { safeJsonParse } from '../utils.js';

const router = express.Router();

// GET store settings
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT settings_json FROM store_settings WHERE id = 1');
    if (rows.length > 0) {
      const settings = safeJsonParse(rows[0].settings_json, {});
      res.json(settings);
    } else {
      res.status(404).json({ error: 'Settings not found.' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

// PUT (update) store settings
router.put('/', async (req, res) => {
    const newSettings = req.body;
    try {
        // mysql2/promise driver handles JS object to JSON string conversion for JSON columns
        await db.query('UPDATE store_settings SET settings_json = ? WHERE id = 1', [newSettings]);
        res.json(newSettings);
    } catch (err) {
        res.status(500).json({ error: 'Failed to update settings', details: err.message });
    }
});

export default router;
