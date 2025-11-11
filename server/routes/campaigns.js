import express from 'express';
import db from '../db.js';

const router = express.Router();

// GET all active campaigns
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM campaigns WHERE is_deleted = 0 ORDER BY startDate DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

// POST a new campaign
router.post('/', async (req, res) => {
  const { name, status, budget, spend, startDate, endDate, source, medium, content, term, cta, cpm, reach } = req.body;
  const newCampaign = {
    id: `camp_${Date.now()}`,
    name, status, budget, spend, startDate, endDate, source, medium, content, term, cta, cpm, reach
  };

  try {
    await db.query('INSERT INTO campaigns SET ?', newCampaign);
    const [createdCampaign] = await db.query('SELECT * FROM campaigns WHERE id = ?', [newCampaign.id]);
    res.status(201).json(createdCampaign[0]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create campaign', details: err.message });
  }
});

// PUT (update) an existing campaign
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { name, status, budget, spend, startDate, endDate, source, medium, content, term, cta, cpm, reach } = req.body;
    const updatedFields = { name, status, budget, spend, startDate, endDate, source, medium, content, term, cta, cpm, reach };

    try {
        await db.query('UPDATE campaigns SET ? WHERE id = ?', [updatedFields, id]);
        const [updatedCampaign] = await db.query('SELECT * FROM campaigns WHERE id = ?', [id]);
        res.json(updatedCampaign[0]);
    } catch (err) {
        res.status(500).json({ error: 'Failed to update campaign', details: err.message });
    }
});

// DELETE (soft delete) a campaign
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('UPDATE campaigns SET is_deleted = 1, deleted_at = NOW() WHERE id = ?', [id]);
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete campaign', details: err.message });
    }
});

export default router;
