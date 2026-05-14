import express from 'express';
import { router } from './routes.js';

const app = express();
const PORT = process.env.PORT || 23001;

app.use(express.json());

app.use('/api/auth', router);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'auth-service' });
});

app.listen(PORT, () => {
  console.log(`Auth service running on port ${PORT}`);
});

export default app;