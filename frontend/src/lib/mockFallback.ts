// Dữ liệu mô phỏng fallback cho các endpoint BE Sprint 5–6 (4.2.1 / 4.3.1)
// khi API /hourly-outputs, /alerts, /reports/productivity, /tv/board, /payroll chưa được merge.

export interface MockHourlyOutput {
  id: number;
  planId: number;
  lineName: string;
  orderCode: string;
  sku: string;
  timeSlot: string;
  hours: number;
  goodQty: number;
  defectQty: number;
  workerCount: number;
  status: 'DRAFT' | 'CONFIRMED';
}

export interface MockWorkerAllocation {
  id: number;
  workerCode: string;
  fullName: string;
  lineName: string;
  sku: string;
  shiftQty: number;
  periodQty: number;
  preservedQty: number;
  unitRate: number;
}

export interface MockAlert {
  id: number;
  type: 'OVERDUE' | 'BEHIND_PLAN' | 'LATE_INPUT';
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  target: string;
  title: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED';
  note?: string;
  createdAt: string;
}

export interface MockProductivityPoint {
  date: string;
  lineName: string;
  goodQty: number;
  hours: number;
  workers: number;
  stdProductivity: number;
}

export interface MockPayrollPeriod {
  id: number;
  periodCode: string;
  rangeLabel: string;
  status: 'DRAFT' | 'FINALIZED';
  finalizedAt?: string;
}

export const INITIAL_HOURLY_OUTPUTS: MockHourlyOutput[] = [
  {
    id: 1,
    planId: 101,
    lineName: 'Chuyền 1',
    orderCode: 'DH-041',
    sku: 'SKU-PL01',
    timeSlot: '07:30–09:30',
    hours: 2,
    goodQty: 132,
    defectQty: 2,
    workerCount: 12,
    status: 'CONFIRMED',
  },
  {
    id: 2,
    planId: 101,
    lineName: 'Chuyền 1',
    orderCode: 'DH-041',
    sku: 'SKU-PL01',
    timeSlot: '09:30–11:30',
    hours: 2,
    goodQty: 136,
    defectQty: 1,
    workerCount: 12,
    status: 'CONFIRMED',
  },
  {
    id: 3,
    planId: 102,
    lineName: 'Chuyền 2',
    orderCode: 'DH-042',
    sku: 'SKU-SM02',
    timeSlot: '13:00–15:00',
    hours: 2,
    goodQty: 96,
    defectQty: 3,
    workerCount: 10,
    status: 'DRAFT',
  },
];

export const INITIAL_WORKER_ALLOCATIONS: MockWorkerAllocation[] = [
  { id: 1, workerCode: 'CN-01', fullName: 'Công nhân 01', lineName: 'Chuyền 1', sku: 'SKU-PL01', shiftQty: 56, periodQty: 338, preservedQty: 40, unitRate: 14500 },
  { id: 2, workerCode: 'CN-02', fullName: 'Công nhân 02', lineName: 'Chuyền 1', sku: 'SKU-PL01', shiftQty: 58, periodQty: 312, preservedQty: 0, unitRate: 14500 },
  { id: 3, workerCode: 'CN-03', fullName: 'Công nhân 03', lineName: 'Chuyền 1', sku: 'SKU-PL01', shiftQty: 52, periodQty: 295, preservedQty: 0, unitRate: 14500 },
  { id: 4, workerCode: 'CN-04', fullName: 'Công nhân 04', lineName: 'Chuyền 1', sku: 'SKU-PL01', shiftQty: 50, periodQty: 280, preservedQty: 0, unitRate: 14500 },
  { id: 5, workerCode: 'CN-05', fullName: 'Công nhân 05', lineName: 'Chuyền 1', sku: 'SKU-PL01', shiftQty: 52, periodQty: 304, preservedQty: 0, unitRate: 14500 },
];

export const INITIAL_ALERTS: MockAlert[] = [
  {
    id: 105,
    type: 'OVERDUE',
    severity: 'HIGH',
    target: 'DH-039',
    title: 'Đơn DH-039 quá hạn giao 1 ngày',
    description: 'Đạt 920/1.000 SP — còn thiếu 80 SP so với hạn giao cam kết.',
    status: 'OPEN',
    createdAt: '2026-12-30 08:15',
  },
  {
    id: 104,
    type: 'BEHIND_PLAN',
    severity: 'MEDIUM',
    target: 'Chuyền 2',
    title: 'Chuyền 2 hụt kế hoạch ngày',
    description: 'Đạt 390/450 SP hôm nay (-60 SP, đạt 86,7% kế hoạch).',
    status: 'OPEN',
    createdAt: '2026-12-30 14:20',
  },
  {
    id: 103,
    type: 'LATE_INPUT',
    severity: 'MEDIUM',
    target: 'Chuyền 2',
    title: 'Chậm nhập SL giờ Ca Chiều',
    description: 'Khung 13:00–15:00 đã quá 45 phút chưa chốt sản lượng.',
    status: 'IN_PROGRESS',
    note: 'Tổ trưởng đang đối soát lại số lỗi',
    createdAt: '2026-12-30 15:45',
  },
  {
    id: 101,
    type: 'LATE_INPUT',
    severity: 'LOW',
    target: 'Chuyền 1',
    title: 'Chậm nhập khung 09:30–11:30',
    description: 'Đã nhập bù đầy đủ và khóa số liệu lúc 11:40.',
    status: 'RESOLVED',
    note: 'Hoàn tất đối soát cuối ca',
    createdAt: '2026-12-30 11:40',
  },
];

export const INITIAL_PRODUCTIVITY: MockProductivityPoint[] = [
  { date: '24/12', lineName: 'Chuyền 1', goodQty: 390, hours: 8, workers: 12, stdProductivity: 4.0 },
  { date: '25/12', lineName: 'Chuyền 1', goodQty: 412, hours: 8, workers: 12, stdProductivity: 4.0 },
  { date: '26/12', lineName: 'Chuyền 1', goodQty: 405, hours: 8, workers: 12, stdProductivity: 4.0 },
  { date: '28/12', lineName: 'Chuyền 1', goodQty: 428, hours: 8, workers: 12, stdProductivity: 4.0 },
  { date: '29/12', lineName: 'Chuyền 1', goodQty: 436, hours: 8, workers: 12, stdProductivity: 4.0 },
  { date: '30/12', lineName: 'Chuyền 1', goodQty: 268, hours: 4, workers: 12, stdProductivity: 4.0 },
  { date: '24/12', lineName: 'Chuyền 2', goodQty: 280, hours: 8, workers: 10, stdProductivity: 3.8 },
  { date: '25/12', lineName: 'Chuyền 2', goodQty: 295, hours: 8, workers: 10, stdProductivity: 3.8 },
  { date: '26/12', lineName: 'Chuyền 2', goodQty: 270, hours: 8, workers: 10, stdProductivity: 3.8 },
  { date: '28/12', lineName: 'Chuyền 2', goodQty: 302, hours: 8, workers: 10, stdProductivity: 3.8 },
  { date: '29/12', lineName: 'Chuyền 2', goodQty: 288, hours: 8, workers: 10, stdProductivity: 3.8 },
  { date: '30/12', lineName: 'Chuyền 2', goodQty: 196, hours: 4, workers: 10, stdProductivity: 3.8 },
  { date: '24/12', lineName: 'Chuyền 3', goodQty: 455, hours: 8, workers: 14, stdProductivity: 4.1 },
  { date: '25/12', lineName: 'Chuyền 3', goodQty: 470, hours: 8, workers: 14, stdProductivity: 4.1 },
  { date: '26/12', lineName: 'Chuyền 3', goodQty: 468, hours: 8, workers: 14, stdProductivity: 4.1 },
  { date: '28/12', lineName: 'Chuyền 3', goodQty: 482, hours: 8, workers: 14, stdProductivity: 4.1 },
  { date: '29/12', lineName: 'Chuyền 3', goodQty: 490, hours: 8, workers: 14, stdProductivity: 4.1 },
  { date: '30/12', lineName: 'Chuyền 3', goodQty: 278, hours: 4, workers: 14, stdProductivity: 4.1 },
];

export const INITIAL_PAYROLL_PERIOD: MockPayrollPeriod = {
  id: 1,
  periodCode: 'KL-2026-12B',
  rangeLabel: '16/12/2026 – 31/12/2026',
  status: 'DRAFT',
};
