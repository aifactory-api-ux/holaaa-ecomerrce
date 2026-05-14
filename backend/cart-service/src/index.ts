import express from 'express';
import { router } from './routes.js';
import { authenticateJWT } from '../../../shared/auth.js';

const app = express();
const PORT = process.env.PORT || 23003;

app.use(express.json());

app.use('/api/cart', authenticateJWT(), router);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'cart-service' });
});

app.listen(PORT, () => {
  console.log(`Cart service running on port ${PORT}`);
});

export default app;