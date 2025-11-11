import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Import routes
import productsRouter from './routes/products.js';
import ordersRouter from './routes/orders.js';
import customersRouter from './routes/customers.js';
import settingsRouter from './routes/settings.js';
import campaignsRouter from './routes/campaigns.js';
import usersRouter from './routes/users.js';
import customizationOptionsRouter from './routes/customizationOptions.js';
import trashRouter from './routes/trash.js';


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' })); // Increase limit for images

// API Routes
app.use('/api/products', productsRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/customers', customersRouter);
app.use('/api/settings', settingsRouter);
app.use('/api/campaigns', campaignsRouter);
app.use('/api/users', usersRouter);
app.use('/api/customization-options', customizationOptionsRouter);
app.use('/api/trash', trashRouter);


// Basic root route
app.get('/', (req, res) => {
  res.send('RocketShop API is flying!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
