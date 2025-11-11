import express from 'express';
import db from '../db.js';
import { safeJsonParse } from '../utils.js';

const router = express.Router();

const parseProduct = (product) => {
    if (!product) return null;
    return {
        ...product,
        imageUrls: safeJsonParse(product.imageUrls, []),
        colors: safeJsonParse(product.colors, []),
        sizes: safeJsonParse(product.sizes, []),
    };
};

// GET all active products
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM products WHERE is_deleted = 0 ORDER BY created_at DESC');
    res.json(rows.map(parseProduct));
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

// POST a new product
router.post('/', async (req, res) => {
  const { name, description, category, price, stock, status, imageUrls, colors, sizes } = req.body;
  const newProduct = {
    id: `prod_${Date.now()}`,
    name, description, category, price, stock, status, 
    imageUrls: JSON.stringify(imageUrls),
    colors: JSON.stringify(colors),
    sizes: JSON.stringify(sizes)
  };

  try {
    await db.query('INSERT INTO products SET ?', newProduct);
    const [createdProduct] = await db.query('SELECT * FROM products WHERE id = ?', [newProduct.id]);
    res.status(201).json(parseProduct(createdProduct[0]));
  } catch (err) {
    res.status(500).json({ error: 'Failed to create product', details: err.message });
  }
});

// PUT (update) an existing product
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { name, description, category, price, stock, status, imageUrls, colors, sizes } = req.body;
    const updatedFields = {
        name, description, category, price, stock, status,
        imageUrls: JSON.stringify(imageUrls),
        colors: JSON.stringify(colors),
        sizes: JSON.stringify(sizes)
    };

    try {
        await db.query('UPDATE products SET ? WHERE id = ?', [updatedFields, id]);
        const [updatedProduct] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
        res.json(parseProduct(updatedProduct[0]));
    } catch (err) {
        res.status(500).json({ error: 'Failed to update product', details: err.message });
    }
});


// DELETE (soft delete) a product
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('UPDATE products SET is_deleted = 1, deleted_at = NOW() WHERE id = ?', [id]);
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete product', details: err.message });
    }
});

export default router;
