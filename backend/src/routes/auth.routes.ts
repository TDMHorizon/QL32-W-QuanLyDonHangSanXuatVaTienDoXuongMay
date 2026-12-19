import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { requireAuth, requireKioskToken, signToken } from '../middleware/auth';

const router = Router();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

router.post('/auth/login', async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Dữ liệu đăng nhập không hợp lệ', details: parsed.error.flatten() });
    return;
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email: parsed.data.email.toLowerCase() },
      include: {
        userRoles: { include: { role: true } },
        worker: true,
      },
    });

    if (!user || !user.isActive) {
      res.status(401).json({ error: 'Email hoặc mật khẩu không đúng' });
      return;
    }

    const valid = await bcrypt.compare(parsed.data.password, user.passwordHash);
    if (!valid) {
      res.status(401).json({ error: 'Email hoặc mật khẩu không đúng' });
      return;
    }

    const roles = user.userRoles.map((ur) => ur.role.code);
    const payload = {
      userId: user.id,
      email: user.email,
      fullName: user.fullName,
      roles,
      workerId: user.worker?.id ?? null,
    };

    const accessToken = signToken(payload);
    res.json({ accessToken, user: payload });
  } catch (err) {
    console.error('[POST /auth/login]', err);
    res.status(500).json({ error: 'Lỗi hệ thống khi đăng nhập' });
  }
});

router.post('/auth/logout', requireAuth, (_req, res) => {
  res.json({ message: 'Đăng xuất thành công' });
});

router.get('/auth/me', requireAuth, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId },
      include: {
        userRoles: { include: { role: true } },
        worker: { include: { productionLine: true } },
      },
    });
    if (!user) {
      res.status(404).json({ error: 'Không tìm thấy người dùng' });
      return;
    }
    res.json({
      userId: user.id,
      email: user.email,
      fullName: user.fullName,
      phone: user.phone,
      roles: user.userRoles.map((ur) => ur.role.code),
      worker: user.worker,
    });
  } catch (err) {
    console.error('[GET /auth/me]', err);
    res.status(500).json({ error: 'Lỗi truy vấn hồ sơ người dùng' });
  }
});

// Trang Cá nhân chỉ đọc của Công nhân
router.get('/me/outputs', requireAuth, async (req, res) => {
  if (!req.user?.workerId) {
    res.json({ data: [] });
    return;
  }
  try {
    const outputs = await prisma.shiftWorkerOutput.findMany({
      where: { workerId: req.user.workerId },
      include: {
        productionPlan: {
          include: {
            productionLine: true,
            shift: true,
            orderItem: { include: { product: true, order: true } },
          },
        },
      },
      orderBy: { id: 'desc' },
      take: 50,
    });
    res.json({ data: outputs });
  } catch (err) {
    console.error('[GET /me/outputs]', err);
    res.status(500).json({ error: 'Lỗi tải sản lượng cá nhân' });
  }
});

router.get('/me/payslips', requireAuth, async (req, res) => {
  if (!req.user?.workerId) {
    res.json({ data: [] });
    return;
  }
  try {
    const payslips = await prisma.payrollLine.findMany({
      where: { workerId: req.user.workerId },
      include: { payrollPeriod: true, product: true },
      orderBy: { id: 'desc' },
    });
    res.json({ data: payslips });
  } catch (err) {
    console.error('[GET /me/payslips]', err);
    res.status(500).json({ error: 'Lỗi tải phiếu lương cá nhân' });
  }
});

// Dashboard TV Kiosk chỉ đọc (xác thực Kiosk Token)
router.get('/tv/board', requireKioskToken, async (_req, res) => {
  try {
    const [lines, openAlerts, recentOrders] = await Promise.all([
      prisma.productionLine.findMany({
        where: { isActive: true },
        include: {
          plans: {
            orderBy: { planDate: 'desc' },
            take: 3,
            include: {
              shift: true,
              orderItem: { include: { product: true, order: true } },
              hourlyOutputs: true,
            },
          },
        },
      }),
      prisma.alert.findMany({
        where: { status: { in: ['OPEN', 'ACKNOWLEDGED'] } },
        orderBy: { createdAt: 'desc' },
        take: 10,
      }),
      prisma.order.findMany({
        where: { status: { in: ['NEW', 'IN_PRODUCTION'] } },
        include: { items: { include: { product: true } } },
        orderBy: { dueDate: 'asc' },
        take: 10,
      }),
    ]);

    res.json({
      generatedAt: new Date().toISOString(),
      refreshSeconds: 30,
      lines,
      openAlerts,
      recentOrders,
    });
  } catch (err) {
    console.error('[GET /tv/board]', err);
    res.status(500).json({ error: 'Lỗi tải dữ liệu TV Kiosk' });
  }
});

export default router;
