import express from 'express';
import { router } from './routes.js';
import { authenticateJWT } from '../../../shared/auth.js';

const app = express();
const PORT = process.env.PORT || 23004;

app.use(express.json());

app.use('/api/orders', authenticateJWT(), router);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'order-service' });
});

app.listen(PORT, () => {
  console.log(`Order service running on port ${PORT}`);
});

export default app;