import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { requireAuth, requireRoles } from '../middleware/auth';

const router = Router();

const createProductSchema = z.object({
  sku: z.string().min(2).max(50),
  name: z.string().min(2).max(200),
  unit: z.string().min(1).max(30).default('Cái'),
  standardProductivity: z.number().positive(),
  unitPieceRate: z.number().nonnegative(),
  description: z.string().optional(),
});

const updateProductSchema = createProductSchema.partial().extend({
  isActive: z.boolean().optional(),
});

router.get('/products', requireAuth, async (req, res) => {
  try {
    const q = (req.query.q as string | undefined)?.trim();
    const products = await prisma.product.findMany({
      where: q
        ? {
            OR: [
              { sku: { contains: q, mode: 'insensitive' } },
              { name: { contains: q, mode: 'insensitive' } },
            ],
          }
        : undefined,
      orderBy: { id: 'desc' },
    });
    res.json({ data: products });
  } catch (err) {
    console.error('[GET /products]', err);
    res.status(500).json({ error: 'Lỗi tải danh mục mã hàng' });
  }
});

router.post('/products', requireAuth, requireRoles('ADMIN', 'PLANNER'), async (req, res) => {
  const parsed = createProductSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Dữ liệu mã hàng không hợp lệ', details: parsed.error.flatten() });
    return;
  }

  try {
    const product = await prisma.product.create({
      data: {
        sku: parsed.data.sku.toUpperCase(),
        name: parsed.data.name,
        unit: parsed.data.unit,
        standardProductivity: parsed.data.standardProductivity,
        unitPieceRate: parsed.data.unitPieceRate,
        description: parsed.data.description,
        pieceRates: {
          create: {
            rateAmount: parsed.data.unitPieceRate,
            effectiveFrom: new Date(),
            note: 'Đơn giá khởi tạo mã hàng',
          },
        },
      },
    });
    res.status(201).json({ data: product });
  } catch (err: any) {
    if (err?.code === 'P2002') {
      res.status(409).json({ error: `Mã SKU "${parsed.data.sku}" đã tồn tại` });
      return;
    }
    console.error('[POST /products]', err);
    res.status(500).json({ error: 'Lỗi tạo mã hàng' });
  }
});

router.patch('/products/:id', requireAuth, requireRoles('ADMIN', 'PLANNER'), async (req, res) => {
  const id = Number(req.params.id);
  const parsed = updateProductSchema.safeParse(req.body);
  if (!Number.isInteger(id) || !parsed.success) {
    res.status(400).json({ error: 'Tham số cập nhật không hợp lệ' });
    return;
  }

  try {
    const updated = await prisma.product.update({
      where: { id },
      data: parsed.data,
    });
    res.json({ data: updated });
  } catch (err: any) {
    if (err?.code === 'P2025') {
      res.status(404).json({ error: 'Không tìm thấy mã hàng' });
      return;
    }
    console.error('[PATCH /products/:id]', err);
    res.status(500).json({ error: 'Lỗi cập nhật mã hàng' });
  }
});

export default router;
