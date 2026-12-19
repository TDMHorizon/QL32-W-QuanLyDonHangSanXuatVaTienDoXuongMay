import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { requireAuth, requireRoles } from '../middleware/auth';

const router = Router();

const createLineSchema = z.object({
  code: z.string().min(2).max(32),
  name: z.string().min(2).max(120),
  capacityWorkers: z.number().int().positive().default(20),
  leaderUserId: z.string().uuid().optional(),
});

const createPlanSchema = z.object({
  orderItemId: z.number().int().positive(),
  productionLineId: z.number().int().positive(),
  shiftId: z.number().int().positive(),
  planDate: z.string().min(8),
  targetQty: z.number().int().positive(),
});

router.get('/lines', requireAuth, async (_req, res) => {
  try {
    const lines = await prisma.productionLine.findMany({
      include: { leader: { select: { id: true, fullName: true, email: true } } },
      orderBy: { code: 'asc' },
    });
    res.json({ data: lines });
  } catch (err) {
    console.error('[GET /lines]', err);
    res.status(500).json({ error: 'Lỗi tải danh mục chuyền may' });
  }
});

router.post('/lines', requireAuth, requireRoles('ADMIN', 'PLANNER'), async (req, res) => {
  const parsed = createLineSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Dữ liệu chuyền may không hợp lệ', details: parsed.error.flatten() });
    return;
  }
  try {
    const line = await prisma.productionLine.create({
      data: { ...parsed.data, code: parsed.data.code.toUpperCase() },
    });
    res.status(201).json({ data: line });
  } catch (err: any) {
    if (err?.code === 'P2002') {
      res.status(409).json({ error: `Mã chuyền "${parsed.data.code}" đã tồn tại` });
      return;
    }
    res.status(500).json({ error: 'Lỗi tạo chuyền may' });
  }
});

router.get('/shifts', requireAuth, async (_req, res) => {
  try {
    const shifts = await prisma.shift.findMany({ orderBy: { code: 'asc' } });
    res.json({ data: shifts });
  } catch (err) {
    console.error('[GET /shifts]', err);
    res.status(500).json({ error: 'Lỗi tải khung ca làm việc' });
  }
});

router.get('/plans', requireAuth, async (req, res) => {
  try {
    const lineId = req.query.lineId ? Number(req.query.lineId) : undefined;
    const shiftId = req.query.shiftId ? Number(req.query.shiftId) : undefined;
    const date = req.query.date as string | undefined;

    const plans = await prisma.productionPlan.findMany({
      where: {
        productionLineId: lineId && Number.isInteger(lineId) ? lineId : undefined,
        shiftId: shiftId && Number.isInteger(shiftId) ? shiftId : undefined,
        planDate: date ? new Date(date) : undefined,
      },
      include: {
        productionLine: true,
        shift: true,
        orderItem: { include: { product: true, order: true } },
      },
      orderBy: [{ planDate: 'desc' }, { id: 'desc' }],
    });
    res.json({ data: plans });
  } catch (err) {
    console.error('[GET /plans]', err);
    res.status(500).json({ error: 'Lỗi tải kế hoạch sản xuất' });
  }
});

router.get('/plans/by-line/:lineId', requireAuth, async (req, res) => {
  const lineId = Number(req.params.lineId);
  if (!Number.isInteger(lineId)) {
    res.status(400).json({ error: 'lineId không hợp lệ' });
    return;
  }
  try {
    const plans = await prisma.productionPlan.findMany({
      where: { productionLineId: lineId },
      include: {
        shift: true,
        orderItem: { include: { product: true, order: true } },
      },
      orderBy: { planDate: 'desc' },
    });
    res.json({ data: plans });
  } catch (err) {
    res.status(500).json({ error: 'Lỗi tải kế hoạch theo chuyền' });
  }
});

router.post('/plans', requireAuth, requireRoles('ADMIN', 'PLANNER'), async (req, res) => {
  const parsed = createPlanSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Dữ liệu kế hoạch chuyền không hợp lệ', details: parsed.error.flatten() });
    return;
  }
  try {
    const plan = await prisma.$transaction(async (tx) => {
      const created = await tx.productionPlan.create({
        data: {
          orderItemId: parsed.data.orderItemId,
          productionLineId: parsed.data.productionLineId,
          shiftId: parsed.data.shiftId,
          planDate: new Date(parsed.data.planDate),
          targetQty: parsed.data.targetQty,
          createdBy: req.user!.userId,
        },
        include: {
          productionLine: true,
          shift: true,
          orderItem: { include: { product: true, order: true } },
        },
      });

      // Tự chuyển trạng thái đơn hàng từ NEW -> IN_PRODUCTION khi đã gán kế hoạch chuyền
      if (created.orderItem.order.status === 'NEW') {
        await tx.order.update({
          where: { id: created.orderItem.orderId },
          data: { status: 'IN_PRODUCTION' },
        });
      }

      return created;
    });

    res.status(201).json({ data: plan });
  } catch (err: any) {
    if (err?.code === 'P2002') {
      res.status(409).json({ error: 'Kế hoạch cho mã hàng / chuyền / ca / ngày này đã tồn tại' });
      return;
    }
    console.error('[POST /plans]', err);
    res.status(500).json({ error: 'Lỗi tạo kế hoạch sản xuất' });
  }
});

export default router;
