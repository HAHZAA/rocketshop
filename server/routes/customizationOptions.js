import express from 'express';
import db from '../db.js';
import { safeJsonParse } from '../utils.js';

const router = express.Router();

const parseOption = (option) => {
    if (!option) return null;
    return {
        ...option,
        colors: safeJsonParse(option.colors, []),
        sizes: safeJsonParse(option.sizes, []),
    };
};

// GET all active options
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM customization_options WHERE is_deleted = 0 ORDER BY name ASC');
    res.json(rows.map(parseOption));
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

// POST a new option
router.post('/', async (req, res) => {
  const { name, description, basePrice, colors, sizes } = req.body;
  const newOption = {
    id: `type_${Date.now()}`,
    name, description, basePrice,
    colors: JSON.stringify(colors),
    sizes: JSON.stringify(sizes),
  };

  try {
    await db.query('INSERT INTO customization_options SET ?', newOption);
    const [createdOption] = await db.query('SELECT * FROM customization_options WHERE id = ?', [newOption.id]);
    res.status(201).json(parseOption(createdOption[0]));
  } catch (err) {
    res.status(500).json({ error: 'Failed to create option', details: err.message });
  }
});

// PUT (update) an existing option
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { name, description, basePrice, colors, sizes } = req.body;
    const updatedFields = {
        name, description, basePrice,
        colors: JSON.stringify(colors),
        sizes: JSON.stringify(sizes),
    };

    try {
        await db.query('UPDATE customization_options SET ? WHERE id = ?', [updatedFields, id]);
        const [updatedOption] = await db.query('SELECT * FROM customization_options WHERE id = ?', [id]);
        res.json(parseOption(updatedOption[0]));
    } catch (err) {
        res.status(500).json({ error: 'Failed to update option', details: err.message });
    }
});

// DELETE (soft delete) an option
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('UPDATE customization_options SET is_deleted = 1, deleted_at = NOW() WHERE id = ?', [id]);
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete option', details: err.message });
    }
});

export default router;
