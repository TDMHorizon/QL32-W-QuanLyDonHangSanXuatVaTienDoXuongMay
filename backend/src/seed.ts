import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import path from 'path';
import { prisma } from './lib/prisma';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config();

async function main() {
  console.log('[Seed] Seeding QL32-W TBK demo data...');

  const roles = [
    { code: 'ADMIN', name: 'Quản trị hệ thống' },
    { code: 'DIRECTOR', name: 'Giám đốc xưởng' },
    { code: 'PLANNER', name: 'Nhân viên Kế hoạch' },
    { code: 'LINE_LEADER', name: 'Tổ trưởng chuyền' },
    { code: 'WORKER', name: 'Công nhân may' },
  ];

  for (const r of roles) {
    await prisma.role.upsert({
      where: { code: r.code },
      update: { name: r.name },
      create: r,
    });
  }

  const passwordHash = await bcrypt.hash('123456', 10);
  const demoUsers = [
    { email: 'admin@tbk.vn', fullName: 'Đỗ Minh Trực', roleCode: 'ADMIN' },
    { email: 'giamdoc@tbk.vn', fullName: 'Nguyễn Minh Hùng', roleCode: 'DIRECTOR' },
    { email: 'kehoach@tbk.vn', fullName: 'Lê Thị Thu Hà', roleCode: 'PLANNER' },
    { email: 'totruong1@tbk.vn', fullName: 'Nguyễn Văn A (Chuyền 1)', roleCode: 'LINE_LEADER' },
    { email: 'cn02@tbk.vn', fullName: 'Công nhân 02 (CN-02)', roleCode: 'WORKER' },
  ];

  const userMap: Record<string, string> = {};
  for (const u of demoUsers) {
    const role = await prisma.role.findUniqueOrThrow({ where: { code: u.roleCode } });
    const user = await prisma.user.upsert({
      where: { email: u.email },
      update: { fullName: u.fullName },
      create: {
        email: u.email,
        fullName: u.fullName,
        passwordHash,
      },
    });
    userMap[u.email] = user.id;
    await prisma.userRole.upsert({
      where: { userId_roleId: { userId: user.id, roleId: role.id } },
      update: {},
      create: { userId: user.id, roleId: role.id },
    });
  }

  const line1 = await prisma.productionLine.upsert({
    where: { code: 'CHUYEN-1' },
    update: { leaderUserId: userMap['totruong1@tbk.vn'] },
    create: {
      code: 'CHUYEN-1',
      name: 'Chuyền 1 — Áo sơ mi',
      leaderUserId: userMap['totruong1@tbk.vn'],
      capacityWorkers: 18,
    },
  });

  const line2 = await prisma.productionLine.upsert({
    where: { code: 'CHUYEN-2' },
    update: {},
    create: { code: 'CHUYEN-2', name: 'Chuyền 2 — Quần tây', capacityWorkers: 20 },
  });

  const workerCn02 = await prisma.worker.upsert({
    where: { workerCode: 'CN-02' },
    update: { productionLineId: line1.id, userId: userMap['cn02@tbk.vn'] },
    create: {
      workerCode: 'CN-02',
      fullName: 'Công nhân 02 (Ẩn danh PII)',
      userId: userMap['cn02@tbk.vn'],
      productionLineId: line1.id,
    },
  });

  const shift1 = await prisma.shift.upsert({
    where: { code: 'CA1' },
    update: {},
    create: { code: 'CA1', name: 'Ca sáng (07:30 – 11:30)', startTime: '07:30', endTime: '11:30' },
  });
  await prisma.shift.upsert({
    where: { code: 'CA2' },
    update: {},
    create: { code: 'CA2', name: 'Ca chiều (13:00 – 17:00)', startTime: '13:00', endTime: '17:00' },
  });

  const sku1 = await prisma.product.upsert({
    where: { sku: 'SM-01' },
    update: {},
    create: {
      sku: 'SM-01',
      name: 'Áo sơ mi nam dài tay cổ đứng',
      unit: 'Cái',
      standardProductivity: 4.5,
      unitPieceRate: 18500,
    },
  });

  const sku2 = await prisma.product.upsert({
    where: { sku: 'QT-02' },
    update: {},
    create: {
      sku: 'QT-02',
      name: 'Quần tây công sở co giãn',
      unit: 'Cái',
      standardProductivity: 3.8,
      unitPieceRate: 24000,
    },
  });

  const order1 = await prisma.order.upsert({
    where: { orderCode: 'DH-2026-001' },
    update: {},
    create: {
      orderCode: 'DH-2026-001',
      customerName: 'Khách hàng KH-01 (Ẩn danh)',
      dueDate: new Date('2026-12-30'),
      status: 'IN_PRODUCTION',
      createdBy: userMap['kehoach@tbk.vn'],
      items: {
        create: [
          { productId: sku1.id, orderedQty: 500, producedQty: 220 },
          { productId: sku2.id, orderedQty: 300, producedQty: 90 },
        ],
      },
    },
    include: { items: true },
  });

  let plan1 = null;
  if (order1.items[0]) {
    plan1 = await prisma.productionPlan.upsert({
      where: {
        orderItemId_productionLineId_shiftId_planDate: {
          orderItemId: order1.items[0].id,
          productionLineId: line1.id,
          shiftId: shift1.id,
          planDate: new Date('2026-12-24'),
        },
      },
      update: {},
      create: {
        orderItemId: order1.items[0].id,
        productionLineId: line1.id,
        shiftId: shift1.id,
        planDate: new Date('2026-12-24'),
        targetQty: 260,
        status: 'IN_PROGRESS',
        createdBy: userMap['kehoach@tbk.vn'],
      },
    });
  }

  // Seed hourly_outputs & shift_worker_outputs for VTI productivity & Worker read-tools
  if (plan1) {
    const existingHourly = await prisma.hourlyOutput.count({ where: { productionPlanId: plan1.id } });
    if (existingHourly === 0) {
      await prisma.hourlyOutput.createMany({
        data: [
          {
            productionPlanId: plan1.id,
            slotStart: '07:30',
            slotEnd: '09:30',
            goodQty: 120,
            defectQty: 3,
            workerCount: 15,
            status: 'CONFIRMED',
            confirmedBy: userMap['totruong1@tbk.vn'],
            confirmedAt: new Date(),
            createdBy: userMap['totruong1@tbk.vn'],
          },
          {
            productionPlanId: plan1.id,
            slotStart: '09:30',
            slotEnd: '11:30',
            goodQty: 100,
            defectQty: 2,
            workerCount: 15,
            status: 'CONFIRMED',
            confirmedBy: userMap['totruong1@tbk.vn'],
            confirmedAt: new Date(),
            createdBy: userMap['totruong1@tbk.vn'],
          },
        ],
      });
    }

    await prisma.shiftWorkerOutput.upsert({
      where: {
        productionPlanId_workerId: {
          productionPlanId: plan1.id,
          workerId: workerCn02.id,
        },
      },
      update: { goodQty: 45, status: 'CONFIRMED' },
      create: {
        productionPlanId: plan1.id,
        workerId: workerCn02.id,
        goodQty: 45,
        status: 'CONFIRMED',
        confirmedBy: userMap['totruong1@tbk.vn'],
        confirmedAt: new Date(),
      },
    });
  }

  // Seed 3 sample alerts (for list_production_alerts & acknowledge_alert Human-in-the-loop)
  const existingAlerts = await prisma.alert.count();
  if (existingAlerts === 0) {
    await prisma.alert.createMany({
      data: [
        {
          alertType: 'BEHIND_PLAN',
          severity: 'HIGH',
          title: 'Chuyền 1 hụt kế hoạch ca sáng (220/260 SP)',
          message: 'Chuyền 1 đạt 220/260 SP mã SM-01, còn thiếu 40 SP so với mục tiêu ca sáng.',
          orderId: order1.id,
          productionLineId: line1.id,
          status: 'OPEN',
        },
        {
          alertType: 'LATE_HOURLY_INPUT',
          severity: 'MEDIUM',
          title: 'Chuyền 2 chậm nhập sản lượng khung 09:30–11:30',
          message: 'Chuyền 2 chưa ghi nhận sản lượng giờ khung 09:30–11:30 quá 30 phút.',
          orderId: order1.id,
          productionLineId: line2.id,
          status: 'OPEN',
        },
        {
          alertType: 'OVERDUE_ORDER',
          severity: 'CRITICAL',
          title: 'Cảnh báo tiến độ đơn DH-2026-001 (38,8% / 6 ngày còn lại)',
          message: 'Đơn DH-2026-001 mới hoàn thành 310/800 SP, cần cân chuyền bổ sung để kịp hạn 30/12.',
          orderId: order1.id,
          productionLineId: line1.id,
          status: 'OPEN',
        },
      ],
    });
  }

  // Seed 1 sample payroll period + line for CN-02 (for get_payroll_period & get_my_output_and_payroll)
  const period = await prisma.payrollPeriod.upsert({
    where: { periodCode: 'KL-2026-12' },
    update: {},
    create: {
      periodCode: 'KL-2026-12',
      startDate: new Date('2026-12-01'),
      endDate: new Date('2026-12-31'),
      status: 'DRAFT',
    },
  });

  await prisma.payrollLine.upsert({
    where: {
      payrollPeriodId_workerId_productId: {
        payrollPeriodId: period.id,
        workerId: workerCn02.id,
        productId: sku1.id,
      },
    },
    update: { totalGoodQty: 45, unitPieceRate: 18500, totalAmount: 832500 },
    create: {
      payrollPeriodId: period.id,
      workerId: workerCn02.id,
      productId: sku1.id,
      totalGoodQty: 45,
      unitPieceRate: 18500,
      totalAmount: 832500,
    },
  });

  console.log('[Seed] Done! Demo accounts, alerts, hourly outputs & payroll ready (password: 123456).');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
