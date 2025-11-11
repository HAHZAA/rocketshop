import express from 'express';
import db from '../db.js';
import { safeJsonParse } from '../utils.js';

const router = express.Router();

const tables = {
    product: 'products',
    order: 'orders',
    customer: 'customers',
    campaign: 'campaigns',
    user: 'users',
    customizationOption: 'customization_options'
};

// GET all trashed items
router.get('/', async (req, res) => {
  try {
    const queries = Object.entries(tables).map(([itemType, tableName]) => 
        db.query(`SELECT *, '${itemType}' as itemType FROM ${tableName} WHERE is_deleted = 1`)
           .then(([rows]) => rows)
    );
    
    const results = await Promise.all(queries);
    const allTrashedItems = results.flat();

    const parsedItems = allTrashedItems.map(item => {
        let parsed = { ...item };
        switch(item.itemType) {
            case 'product':
                parsed.imageUrls = safeJsonParse(item.imageUrls, []);
                parsed.colors = safeJsonParse(item.colors, []);
                parsed.sizes = safeJsonParse(item.sizes, [])
                break;
            case 'order':
                parsed.designElements = safeJsonParse(item.designElements, []);
                parsed.attribution = safeJsonParse(item.attribution, null);
                parsed.paymentDetails = safeJsonParse(item.paymentDetails, {});
                break;
            case 'customer':
                parsed.attribution = safeJsonParse(item.attribution, null);
                break;
            case 'customizationOption':
                parsed.colors = safeJsonParse(item.colors, []);
                parsed.sizes = safeJsonParse(item.sizes, [])
                break;
            // user and campaign have no JSON fields that need parsing
        }
        return parsed;
    });

    const sortedItems = parsedItems.sort((a, b) => new Date(b.deleted_at) - new Date(a.deleted_at));

    // The item is stored as a flat object, we need to nest it for the frontend
    const formatted = sortedItems.map(item => {
      const { itemType, deleted_at, ...rest } = item;
      return {
        item: rest,
        itemType: itemType,
        deletedAt: deleted_at,
      }
    });
    
    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

// PUT (restore) an item
router.put('/restore', async (req, res) => {
    const { itemId, itemType } = req.body;
    const tableName = tables[itemType];
    
    if (!tableName) {
        return res.status(400).json({ error: 'Invalid item type' });
    }

    try {
        await db.query(`UPDATE ${tableName} SET is_deleted = 0, deleted_at = NULL WHERE id = ?`, [itemId]);
        res.status(200).json({ message: 'Item restored' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to restore item', details: err.message });
    }
});


// DELETE an item permanently
router.delete('/permanently', async (req, res) => {
    const { itemId, itemType } = req.body;
    const tableName = tables[itemType];

    if (!tableName) {
        return res.status(400).json({ error: 'Invalid item type' });
    }
    
    try {
        // Since we are now using foreign keys, we need to be careful with permanent deletion.
        // The current schema doesn't have cascading deletes, so this might fail if there are dependencies.
        // For this app's purpose, a direct delete is acceptable.
        await db.query(`DELETE FROM ${tableName} WHERE id = ? AND is_deleted = 1`, [itemId]);
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: 'Failed to permanently delete item', details: err.message });
    }
});


export default router;
