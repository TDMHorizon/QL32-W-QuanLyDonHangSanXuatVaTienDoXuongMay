import crypto from 'crypto';
import { prisma } from '../lib/prisma';
import { AuthUser } from '../middleware/auth';

export interface ToolDefinition {
  rbacRoles: string[];
  accessType: 'READ' | 'WRITE_CONFIRM_REQUIRED';
  spec: {
    type: 'function';
    function: {
      name: string;
      description: string;
      parameters: Record<string, unknown>;
    };
  };
}

export interface PendingAlertAction {
  confirmationToken: string;
  toolName: 'acknowledge_alert';
  userId: string;
  alertId: number;
  alertTitle: string;
  currentStatus: string;
  newStatus: 'ACKNOWLEDGED' | 'RESOLVED';
  resolutionNote: string;
  expiresAt: number;
}

const pendingActions = new Map<string, PendingAlertAction>();
const PENDING_TTL_MS = 5 * 60 * 1000;

export const ALL_TOOLS: ToolDefinition[] = [
  {
    rbacRoles: ['ADMIN', 'PLANNER', 'DIRECTOR', 'LINE_LEADER'],
    accessType: 'READ',
    spec: {
      type: 'function',
      function: {
        name: 'get_order_progress',
        description:
          'Tra cứu tiến độ hoàn thành chi tiết của đơn hàng sản xuất hoặc mã hàng (SKU) từ CSDL thực tế.',
        parameters: {
          type: 'object',
          properties: {
            order_code: { type: 'string', description: 'Mã đơn hàng (vd: DH-2026-001). Có thể để trống.' },
            status: { type: 'string', enum: ['NEW', 'IN_PRODUCTION', 'COMPLETED', 'CANCELLED'] },
          },
        },
      },
    },
  },
  {
    rbacRoles: ['ADMIN', 'PLANNER', 'DIRECTOR', 'LINE_LEADER'],
    accessType: 'READ',
    spec: {
      type: 'function',
      function: {
        name: 'get_line_status',
        description: 'Xem tình trạng kế hoạch sản xuất, sản lượng đạt chuẩn theo giờ/ca và số công nhân đứng chuyền.',
        parameters: {
          type: 'object',
          properties: {
            line_code: { type: 'string', description: 'Mã chuyền (vd: CHUYEN-1). Để trống để xem tất cả.' },
          },
        },
      },
    },
  },
  {
    rbacRoles: ['ADMIN', 'PLANNER', 'DIRECTOR', 'LINE_LEADER'],
    accessType: 'READ',
    spec: {
      type: 'function',
      function: {
        name: 'list_production_alerts',
        description: 'Liệt kê các cảnh báo sản xuất (đơn quá hạn, hụt kế hoạch, chậm nhập SL giờ).',
        parameters: {
          type: 'object',
          properties: {
            status: { type: 'string', enum: ['OPEN', 'ACKNOWLEDGED', 'RESOLVED'] },
            alert_type: { type: 'string', enum: ['OVERDUE_ORDER', 'BEHIND_PLAN', 'LATE_HOURLY_INPUT'] },
          },
        },
      },
    },
  },
  {
    rbacRoles: ['ADMIN', 'PLANNER', 'DIRECTOR'],
    accessType: 'READ',
    spec: {
      type: 'function',
      function: {
        name: 'get_productivity_summary',
        description:
          'Tổng hợp năng suất chuyền/xưởng (sản phẩm/giờ công) và % hiệu suất so với định mức chuẩn theo công thức VTI Solutions.',
        parameters: {
          type: 'object',
          properties: {
            line_code: { type: 'string', description: 'Lọc theo mã chuyền (tùy chọn).' },
          },
        },
      },
    },
  },
  {
    rbacRoles: ['ADMIN', 'DIRECTOR'],
    accessType: 'READ',
    spec: {
      type: 'function',
      function: {
        name: 'get_payroll_period',
        description: 'Tóm tắt số liệu kỳ lương khoán toàn xưởng (chỉ dành cho Admin và Giám đốc).',
        parameters: {
          type: 'object',
          properties: {
            period_code: { type: 'string', description: 'Mã kỳ lương (vd: KL-2026-12).' },
          },
        },
      },
    },
  },
  {
    rbacRoles: ['WORKER'],
    accessType: 'READ',
    spec: {
      type: 'function',
      function: {
        name: 'get_my_output_and_payroll',
        description: 'Tra cứu sản lượng đạt chuẩn theo ca và phiếu lương khoán cá nhân của chính công nhân đang đăng nhập.',
        parameters: {
          type: 'object',
          properties: {},
        },
      },
    },
  },
  {
    rbacRoles: ['ADMIN', 'PLANNER', 'DIRECTOR'],
    accessType: 'WRITE_CONFIRM_REQUIRED',
    spec: {
      type: 'function',
      function: {
        name: 'acknowledge_alert',
        description:
          'Đề xuất cập nhật trạng thái xử lý một cảnh báo sản xuất (sang ACKNOWLEDGED hoặc RESOLVED kèm ghi chú). BẮT BUỘC qua bước người dùng bấm xác nhận trên giao diện.',
        parameters: {
          type: 'object',
          properties: {
            alert_id: { type: 'integer', description: 'ID số nguyên của cảnh báo (vd: 1).' },
            new_status: { type: 'string', enum: ['ACKNOWLEDGED', 'RESOLVED'] },
            resolution_note: { type: 'string', description: 'Ghi chú xử lý cảnh báo (tối thiểu 5 ký tự).' },
          },
          required: ['alert_id', 'new_status', 'resolution_note'],
        },
      },
    },
  },
];

export function hasToolAccess(user: AuthUser, toolName: string): boolean {
  const def = ALL_TOOLS.find((t) => t.spec.function.name === toolName);
  if (!def) return false;
  return user.roles.some((r) => def.rbacRoles.includes(r));
}

export function getAllowedToolSpecs(user: AuthUser) {
  return ALL_TOOLS.filter((t) => user.roles.some((r) => t.rbacRoles.includes(r))).map((t) => t.spec);
}

function parseHoursDiff(start: string, end: string): number {
  const [sh, sm] = start.split(':').map(Number);
  const [eh, em] = end.split(':').map(Number);
  if (Number.isNaN(sh) || Number.isNaN(eh)) return 2;
  const diff = (eh * 60 + (em || 0) - (sh * 60 + (sm || 0))) / 60;
  return diff > 0 ? diff : 2;
}

export async function executeReadTool(
  user: AuthUser,
  toolName: string,
  args: Record<string, any>,
): Promise<Record<string, unknown>> {
  if (!hasToolAccess(user, toolName)) {
    return { error: `Từ chối truy cập: vai trò ${user.roles.join(', ')} không có quyền gọi tool ${toolName}.` };
  }

  switch (toolName) {
    case 'get_order_progress': {
      const orders = await prisma.order.findMany({
        where: {
          orderCode: args.order_code ? { contains: String(args.order_code), mode: 'insensitive' } : undefined,
          status: args.status ? String(args.status) : undefined,
        },
        include: { items: { include: { product: true } } },
        orderBy: { dueDate: 'asc' },
        take: 10,
      });
      return {
        orders: orders.map((o) => {
          const ordered = o.items.reduce((s, i) => s + i.orderedQty, 0);
          const produced = o.items.reduce((s, i) => s + i.producedQty, 0);
          return {
            orderCode: o.orderCode,
            customerName: o.customerName,
            dueDate: o.dueDate.toISOString().slice(0, 10),
            status: o.status,
            produced,
            ordered,
            progressPct: ordered > 0 ? Math.round((produced / ordered) * 1000) / 10 : 0,
            items: o.items.map((i) => ({
              sku: i.product.sku,
              name: i.product.name,
              producedQty: i.producedQty,
              orderedQty: i.orderedQty,
            })),
          };
        }),
      };
    }

    case 'get_line_status': {
      const lines = await prisma.productionLine.findMany({
        where: args.line_code ? { code: { contains: String(args.line_code), mode: 'insensitive' } } : undefined,
        include: {
          plans: {
            orderBy: { planDate: 'desc' },
            take: 3,
            include: {
              shift: true,
              orderItem: { include: { order: true, product: true } },
              hourlyOutputs: true,
            },
          },
        },
      });
      return {
        lines: lines.map((l) => ({
          code: l.code,
          name: l.name,
          capacityWorkers: l.capacityWorkers,
          plans: l.plans.map((p) => ({
            planDate: p.planDate.toISOString().slice(0, 10),
            shift: p.shift.name,
            orderCode: p.orderItem.order.orderCode,
            sku: p.orderItem.product.sku,
            targetQty: p.targetQty,
            goodQty: p.hourlyOutputs.reduce((s, h) => s + h.goodQty, 0),
            defectQty: p.hourlyOutputs.reduce((s, h) => s + h.defectQty, 0),
          })),
        })),
      };
    }

    case 'list_production_alerts': {
      const alerts = await prisma.alert.findMany({
        where: {
          status: args.status ? String(args.status) : undefined,
          alertType: args.alert_type ? String(args.alert_type) : undefined,
        },
        include: { order: true, productionLine: true },
        orderBy: { id: 'asc' },
        take: 15,
      });
      return {
        total: alerts.length,
        alerts: alerts.map((a) => ({
          id: a.id,
          alertType: a.alertType,
          severity: a.severity,
          status: a.status,
          title: a.title,
          message: a.message,
          orderCode: a.order?.orderCode ?? null,
          lineCode: a.productionLine?.code ?? null,
          acknowledgeNote: a.acknowledgeNote ?? null,
        })),
      };
    }

    case 'get_productivity_summary': {
      const outputs = await prisma.hourlyOutput.findMany({
        where: {
          status: 'CONFIRMED',
          productionPlan: args.line_code
            ? { productionLine: { code: { contains: String(args.line_code), mode: 'insensitive' } } }
            : undefined,
        },
        include: {
          productionPlan: {
            include: {
              productionLine: true,
              orderItem: { include: { product: true } },
            },
          },
        },
      });

      let totalGood = 0;
      let totalDefect = 0;
      let totalManHours = 0;
      for (const h of outputs) {
        totalGood += h.goodQty;
        totalDefect += h.defectQty;
        totalManHours += parseHoursDiff(h.slotStart, h.slotEnd) * h.workerCount;
      }
      const actualProductivity = totalManHours > 0 ? Math.round((totalGood / totalManHours) * 100) / 100 : 0;
      const stdProd =
        outputs.length > 0 ? Number(outputs[0].productionPlan.orderItem.product.standardProductivity) : 4.5;
      const efficiencyPct = stdProd > 0 ? Math.round((actualProductivity / stdProd) * 1000) / 10 : 0;

      return {
        formula: 'VTI Solutions: NS = Tổng SL đạt chuẩn / Σ(Số giờ × Số CN)',
        confirmedRecords: outputs.length,
        totalGoodQty: totalGood,
        totalDefectQty: totalDefect,
        totalManHours,
        actualProductivitySpPerManHour: actualProductivity,
        standardProductivitySpPerManHour: stdProd,
        efficiencyPct,
      };
    }

    case 'get_payroll_period': {
      const periods = await prisma.payrollPeriod.findMany({
        where: args.period_code ? { periodCode: String(args.period_code) } : undefined,
        include: { payrollLines: { include: { worker: true, product: true } } },
        orderBy: { startDate: 'desc' },
        take: 3,
      });
      return {
        periods: periods.map((p) => ({
          periodCode: p.periodCode,
          startDate: p.startDate.toISOString().slice(0, 10),
          endDate: p.endDate.toISOString().slice(0, 10),
          status: p.status,
          totalGoodQty: p.payrollLines.reduce((s, l) => s + l.totalGoodQty, 0),
          totalPayrollVnd: p.payrollLines.reduce((s, l) => s + Number(l.totalAmount), 0),
          workerCount: new Set(p.payrollLines.map((l) => l.workerId)).size,
        })),
      };
    }

    case 'get_my_output_and_payroll': {
      if (!user.workerId) {
        return { error: 'Tài khoản hiện tại không gắn hồ sơ công nhân (workerId).' };
      }
      const [outputs, payslips] = await Promise.all([
        prisma.shiftWorkerOutput.findMany({
          where: { workerId: user.workerId },
          include: { productionPlan: { include: { shift: true, orderItem: { include: { product: true } } } } },
          take: 20,
        }),
        prisma.payrollLine.findMany({
          where: { workerId: user.workerId },
          include: { payrollPeriod: true, product: true },
        }),
      ]);
      return {
        workerId: user.workerId,
        shiftOutputs: outputs.map((o) => ({
          planDate: o.productionPlan.planDate.toISOString().slice(0, 10),
          shift: o.productionPlan.shift.name,
          sku: o.productionPlan.orderItem.product.sku,
          goodQty: o.goodQty,
          status: o.status,
        })),
        payslips: payslips.map((p) => ({
          periodCode: p.payrollPeriod.periodCode,
          periodStatus: p.payrollPeriod.status,
          sku: p.product.sku,
          totalGoodQty: p.totalGoodQty,
          unitPieceRate: Number(p.unitPieceRate),
          totalAmountVnd: Number(p.totalAmount),
        })),
      };
    }

    default:
      return { error: `Tool không hợp lệ: ${toolName}` };
  }
}

export async function createPendingAlertAction(
  user: AuthUser,
  args: Record<string, any>,
): Promise<{ pendingAction?: PendingAlertAction; error?: string }> {
  if (!hasToolAccess(user, 'acknowledge_alert')) {
    return { error: 'Bạn không có quyền cập nhật trạng thái cảnh báo.' };
  }

  const alertId = Number(args.alert_id);
  const rawStatus = String(args.new_status || 'ACKNOWLEDGED').toUpperCase();
  const newStatus: 'ACKNOWLEDGED' | 'RESOLVED' = rawStatus === 'RESOLVED' ? 'RESOLVED' : 'ACKNOWLEDGED';
  const resolutionNote = String(args.resolution_note || '').trim();

  if (!Number.isInteger(alertId) || alertId <= 0) {
    return { error: 'Mã cảnh báo (alert_id) không hợp lệ.' };
  }
  if (resolutionNote.length < 5) {
    return { error: 'Ghi chú xử lý cảnh báo phải có ít nhất 5 ký tự.' };
  }

  const alert = await prisma.alert.findUnique({ where: { id: alertId } });
  if (!alert) {
    return { error: `Không tìm thấy cảnh báo #${alertId} trong hệ thống.` };
  }

  const token = crypto.randomUUID();
  const pending: PendingAlertAction = {
    confirmationToken: token,
    toolName: 'acknowledge_alert',
    userId: user.userId,
    alertId: alert.id,
    alertTitle: alert.title,
    currentStatus: alert.status,
    newStatus,
    resolutionNote,
    expiresAt: Date.now() + PENDING_TTL_MS,
  };
  pendingActions.set(token, pending);
  return { pendingAction: pending };
}

export async function confirmPendingAction(
  user: AuthUser,
  confirmationToken: string,
  decision: 'CONFIRM' | 'CANCEL',
): Promise<{ ok: boolean; message: string; alert?: Record<string, unknown> }> {
  const pending = pendingActions.get(confirmationToken);
  if (!pending) {
    return { ok: false, message: 'Mã xác nhận không tồn tại hoặc đã được sử dụng.' };
  }
  if (pending.expiresAt < Date.now()) {
    pendingActions.delete(confirmationToken);
    return { ok: false, message: 'Mã xác nhận đã hết hạn (quá 5 phút). Vui lòng yêu cầu lại.' };
  }
  if (pending.userId !== user.userId) {
    return { ok: false, message: 'Từ chối: mã xác nhận này thuộc về phiên người dùng khác.' };
  }
  if (!hasToolAccess(user, 'acknowledge_alert')) {
    pendingActions.delete(confirmationToken);
    return { ok: false, message: 'Bạn không có quyền thực hiện thao tác này.' };
  }

  pendingActions.delete(confirmationToken);

  if (decision === 'CANCEL') {
    return { ok: true, message: `Đã hủy đề xuất cập nhật cảnh báo #${pending.alertId}. Không có thay đổi nào được ghi vào CSDL.` };
  }

  const updated = await prisma.alert.update({
    where: { id: pending.alertId },
    data: {
      status: pending.newStatus,
      acknowledgedBy: user.userId,
      acknowledgedAt: new Date(),
      acknowledgeNote: pending.resolutionNote,
    },
  });

  return {
    ok: true,
    message: `Đã cập nhật thành công cảnh báo #${updated.id} (${updated.title}) sang trạng thái ${updated.status} với ghi chú: "${updated.acknowledgeNote}".`,
    alert: {
      id: updated.id,
      status: updated.status,
      acknowledgeNote: updated.acknowledgeNote,
      acknowledgedAt: updated.acknowledgedAt,
    },
  };
}
