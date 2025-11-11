import express from 'express';
import db from '../db.js';
import { safeJsonParse } from '../utils.js';

const router = express.Router();

const parseOrder = (order) => {
    if (!order) return null;
    return {
        ...order,
        designElements: safeJsonParse(order.designElements, []),
        attribution: safeJsonParse(order.attribution, null),
        paymentDetails: safeJsonParse(order.paymentDetails, {}),
    };
};

// GET all active orders
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM orders WHERE is_deleted = 0 ORDER BY created_at DESC');
    res.json(rows.map(parseOrder));
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

// POST a new order
router.post('/', async (req, res) => {
  const { 
      firstName, lastName, phoneNumber, state, address, productName, productId, 
      color, size, quantity, price, status, orderDate, designElements, 
      designNotes, attribution, paymentDetails 
  } = req.body;
  
  try {
    // Get the highest current order number by casting the orderNumber to a number.
    const [lastOrder] = await db.query('SELECT MAX(CAST(orderNumber AS UNSIGNED)) as maxNumber FROM orders');
    const newOrderNumber = (lastOrder[0].maxNumber || 0) + 1;
    const formattedOrderNumber = String(newOrderNumber).padStart(4, '0');

    const newOrderId = `ord_${Date.now()}`;

    const newOrder = {
      id: newOrderId,
      orderNumber: formattedOrderNumber,
      customerName: `${firstName} ${lastName}`.trim(),
      firstName, lastName, phoneNumber, state, address, productName, productId,
      color, size, quantity, price, status, orderDate,
      designElements: JSON.stringify(designElements),
      designNotes,
      attribution: JSON.stringify(attribution),
      paymentDetails: JSON.stringify(paymentDetails),
    };

    await db.query('INSERT INTO orders SET ?', newOrder);
    const [createdOrder] = await db.query('SELECT * FROM orders WHERE id = ?', [newOrder.id]);
    res.status(201).json(parseOrder(createdOrder[0]));
  } catch (err) {
    res.status(500).json({ error: 'Failed to create order', details: err.message });
  }
});

// PUT (update) an existing order
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { 
      firstName, lastName, phoneNumber, state, address, productName, color, 
      size, quantity, price, status, orderDate, paymentDetails, designElements, designNotes, attribution
    } = req.body;
    
    // orderNumber is immutable and not included in the update.
    const updatedFields = {
      customerName: `${firstName} ${lastName}`.trim(),
      firstName, lastName, phoneNumber, state, address, productName, color, size,
      quantity, price, status, orderDate,
      designElements: JSON.stringify(designElements),
      designNotes,
      attribution: JSON.stringify(attribution),
      paymentDetails: JSON.stringify(paymentDetails)
    };

    try {
        await db.query('UPDATE orders SET ? WHERE id = ?', [updatedFields, id]);
        const [updatedOrder] = await db.query('SELECT * FROM orders WHERE id = ?', [id]);
        res.json(parseOrder(updatedOrder[0]));
    } catch (err) {
        res.status(500).json({ error: 'Failed to update order', details: err.message });
    }
});

// DELETE (soft delete) an order
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('UPDATE orders SET is_deleted = 1, deleted_at = NOW() WHERE id = ?', [id]);
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete order', details: err.message });
    }
});

export default router;