import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import yaml from 'js-yaml';
import path from 'path';
import swaggerUi from 'swagger-ui-express';
import authRoutes from './routes/auth.routes';
import chatRoutes from './routes/chat.routes';
import ordersRoutes from './routes/orders.routes';
import plansRoutes from './routes/plans.routes';
import productsRoutes from './routes/products.routes';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 4001);

app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());

const openApiPath = path.resolve(__dirname, '../../04-thiet-ke-he-thong/api/openapi-v1.yaml');
if (fs.existsSync(openApiPath)) {
  const swaggerDoc = yaml.load(fs.readFileSync(openApiPath, 'utf8')) as Record<string, unknown>;
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc));
}

app.get('/api/v1/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'ql32w-backend',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/v1', authRoutes);
app.use('/api/v1', productsRoutes);
app.use('/api/v1', ordersRoutes);
app.use('/api/v1', plansRoutes);
app.use('/api/v1', chatRoutes);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`[QL32-W Backend] Running at http://localhost:${PORT} (Swagger: /api-docs)`);
  });
}

export default app;
