import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { requireAuth, requireRoles } from '../middleware/auth';

const router = Router();

const createOrderSchema = z.object({
  orderCode: z.string().min(2).max(50),
  customerName: z.string().min(2).max(200),
  dueDate: z.string().min(8),
  items: z
    .array(
      z.object({
        productId: z.number().int().positive(),
        orderedQty: z.number().int().positive(),
        note: z.string().optional(),
      }),
    )
    .min(1),
});

const adjustOrderSchema = z.object({
  dueDate: z.string().min(8).optional(),
  status: z.enum(['NEW', 'IN_PRODUCTION', 'COMPLETED', 'CANCELLED']).optional(),
  adjustmentReason: z.string().min(3, 'Bắt buộc nhập lý do khi điều chỉnh/hủy đơn hàng'),
  items: z
    .array(
      z.object({
        orderItemId: z.number().int().positive(),
        orderedQty: z.number().int().positive(),
      }),
    )
    .optional(),
});

router.get('/orders', requireAuth, async (req, res) => {
  try {
    const status = req.query.status as string | undefined;
    const orders = await prisma.order.findMany({
      where: status ? { status } : undefined,
      include: {
        items: { include: { product: true } },
      },
      orderBy: { dueDate: 'asc' },
    });

    const enriched = orders.map((o) => {
      const totalOrdered = o.items.reduce((acc, i) => acc + i.orderedQty, 0);
      const totalProduced = o.items.reduce((acc, i) => acc + i.producedQty, 0);
      const progressPct = totalOrdered > 0 ? Math.round((totalProduced / totalOrdered) * 1000) / 10 : 0;
      return { ...o, totalOrdered, totalProduced, progressPct };
    });

    res.json({ data: enriched });
  } catch (err) {
    console.error('[GET /orders]', err);
    res.status(500).json({ error: 'Lỗi tải danh sách đơn hàng' });
  }
});

router.post('/orders', requireAuth, requireRoles('ADMIN', 'PLANNER'), async (req, res) => {
  const parsed = createOrderSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Dữ liệu đơn hàng không hợp lệ', details: parsed.error.flatten() });
    return;
  }

  try {
    const order = await prisma.order.create({
      data: {
        orderCode: parsed.data.orderCode.toUpperCase(),
        customerName: parsed.data.customerName,
        dueDate: new Date(parsed.data.dueDate),
        status: 'NEW',
        createdBy: req.user!.userId,
        items: {
          create: parsed.data.items.map((item) => ({
            productId: item.productId,
            orderedQty: item.orderedQty,
            note: item.note,
          })),
        },
      },
      include: { items: { include: { product: true } } },
    });
    res.status(201).json({ data: order });
  } catch (err: any) {
    if (err?.code === 'P2002') {
      res.status(409).json({ error: `Mã đơn hàng "${parsed.data.orderCode}" đã tồn tại` });
      return;
    }
    console.error('[POST /orders]', err);
    res.status(500).json({ error: 'Lỗi tạo đơn hàng' });
  }
});

// Điều chỉnh biến động đơn hàng đang sản xuất (Rule: SL mới >= SL đã may, bắt buộc lý do, hủy bảo lưu SL tính lương)
router.patch('/orders/:id', requireAuth, requireRoles('ADMIN', 'PLANNER'), async (req, res) => {
  const id = Number(req.params.id);
  const parsed = adjustOrderSchema.safeParse(req.body);
  if (!Number.isInteger(id) || !parsed.success) {
    res.status(400).json({ error: 'Dữ liệu điều chỉnh đơn hàng không hợp lệ', details: parsed.success ? undefined : parsed.error.flatten() });
    return;
  }

  try {
    const existing = await prisma.order.findUnique({
      where: { id },
      include: { items: true },
    });
    if (!existing) {
      res.status(404).json({ error: 'Không tìm thấy đơn hàng' });
      return;
    }

    // Kiểm tra rule: SL mới >= SL đã may (producedQty)
    if (parsed.data.items) {
      for (const reqItem of parsed.data.items) {
        const dbItem = existing.items.find((i) => i.id === reqItem.orderItemId);
        if (!dbItem) {
          res.status(404).json({ error: `Không tìm thấy dòng đơn hàng #${reqItem.orderItemId}` });
          return;
        }
        if (reqItem.orderedQty < dbItem.producedQty) {
          res.status(409).json({
            error: `Không thể giảm số lượng đặt (${reqItem.orderedQty}) nhỏ hơn số lượng đã may (${dbItem.producedQty})`,
            orderItemId: dbItem.id,
            producedQty: dbItem.producedQty,
          });
          return;
        }
      }
    }

    const updated = await prisma.$transaction(async (tx) => {
      if (parsed.data.items) {
        for (const reqItem of parsed.data.items) {
          await tx.orderItem.update({
            where: { id: reqItem.orderItemId },
            data: { orderedQty: reqItem.orderedQty },
          });
        }
      }

      return tx.order.update({
        where: { id },
        data: {
          dueDate: parsed.data.dueDate ? new Date(parsed.data.dueDate) : undefined,
          status: parsed.data.status,
          adjustmentReason: parsed.data.adjustmentReason,
        },
        include: { items: { include: { product: true } } },
      });
    });

    res.json({ data: updated });
  } catch (err) {
    console.error('[PATCH /orders/:id]', err);
    res.status(500).json({ error: 'Lỗi cập nhật biến động đơn hàng' });
  }
});

export default router;
