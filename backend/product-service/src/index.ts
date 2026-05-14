import express from 'express';
import { router } from './routes.js';

const app = express();
const PORT = process.env.PORT || 23002;

app.use(express.json());

app.use('/api/products', router);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'product-service' });
});

app.listen(PORT, async () => {
  console.log(`Product service running on port ${PORT}`);
});

export default app;