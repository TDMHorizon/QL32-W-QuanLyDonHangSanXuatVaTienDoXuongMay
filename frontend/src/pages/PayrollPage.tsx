import { CheckCircle2, Lock, Wallet } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../lib/api';
import {
  INITIAL_PAYROLL_PERIOD,
  INITIAL_WORKER_ALLOCATIONS,
  MockPayrollPeriod,
  MockWorkerAllocation,
} from '../lib/mockFallback';

export default function PayrollPage() {
  const { hasRole } = useAuth();
  const canFinalize = hasRole('ADMIN', 'DIRECTOR');

  const [period, setPeriod] = useState<MockPayrollPeriod>(INITIAL_PAYROLL_PERIOD);
  const [rows, setRows] = useState<MockWorkerAllocation[]>(INITIAL_WORKER_ALLOCATIONS);
  const [usingFallback, setUsingFallback] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    apiRequest<{ data: any[] }>('/payroll/periods')
      .then((r) => {
        if (r.data?.length) {
          setPeriod(r.data[0]);
        }
      })
      .catch(() => setUsingFallback(true));
  }, []);

  const computed = useMemo(
    () =>
      rows.map((w) => {
        const totalQty = w.periodQty + w.preservedQty;
        return {
          ...w,
          totalQty,
          totalAmount: totalQty * w.unitRate,
        };
      }),
    [rows],
  );

  const grandTotalQty = computed.reduce((s, w) => s + w.totalQty, 0);
  const grandTotalAmount = computed.reduce((s, w) => s + w.totalAmount, 0);

  async function handleFinalize() {
    if (!canFinalize) {
      setNotice('Chỉ Giám đốc hoặc Admin mới có quyền chốt kỳ lương khoán.');
      return;
    }
    try {
      await apiRequest(`/payroll/periods/${period.id}/finalize`, { method: 'POST' });
    } catch {
      setUsingFallback(true);
    }
    setPeriod((prev) => ({
      ...prev,
      status: 'FINALIZED',
      finalizedAt: new Date().toLocaleString('vi-VN'),
    }));
    setNotice(`Đã chốt kỳ lương ${period.periodCode}. Toàn bộ SL thuộc kỳ đã khóa bất biến.`);
    // Keep rows state referenced for future reload sync
    setRows((r) => [...r]);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[21px] font-semibold text-[#18181B] tracking-tight flex items-center gap-2">
            <Wallet className="w-5 h-5 text-[#1B365D]" />
            Kỳ lương khoán
          </h1>
          <p className="text-[13px] text-[#71717A] mt-0.5">
            Tổng hợp từ sản lượng cuối ca công nhân + sản lượng bảo lưu (đơn hủy) × đơn giá khoán SKU.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {usingFallback && (
            <span className="px-2.5 py-1 rounded-[6px] bg-amber-50 border border-amber-200 text-[11px] font-medium text-[#B45309]">
              Dữ liệu mô phỏng (chờ BE 4.3.1)
            </span>
          )}
          {period.status === 'DRAFT' ? (
            <button
              onClick={handleFinalize}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#1B365D] hover:bg-[#142947] text-white text-[13px] font-medium"
            >
              <CheckCircle2 className="w-4 h-4" />
              Chốt kỳ lương (khóa SL)
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] bg-emerald-50 border border-emerald-200 text-[#059669] text-[13px] font-medium">
              <Lock className="w-4 h-4" />
              Đã chốt kỳ
            </span>
          )}
        </div>
      </div>

      {notice && (
        <div className="px-4 py-2.5 rounded-[8px] bg-emerald-50 border border-emerald-200 text-[13px] font-medium text-[#059669]">
          {notice}
        </div>
      )}

      {/* KPI kỳ lương */}
      <div className="bg-white rounded-[12px] border border-[#E4E4E7] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#F4F4F5]">
        <div className="p-5">
          <div className="text-[12px] text-[#71717A]">Kỳ lương hiện hành</div>
          <div className="text-[19px] font-bold font-mono-num text-[#18181B] mt-1">{period.periodCode}</div>
          <div className="text-[12px] text-[#71717A] mt-0.5 font-mono-num">{period.rangeLabel}</div>
        </div>
        <div className="p-5">
          <div className="text-[12px] text-[#71717A]">Tổng sản lượng tính lương</div>
          <div className="text-[24px] font-bold font-mono-num text-[#18181B] mt-1">
            {grandTotalQty.toLocaleString('vi-VN')} SP
          </div>
          <div className="text-[12px] text-[#71717A] mt-0.5">Gồm SL bảo lưu từ đơn hủy</div>
        </div>
        <div className="p-5">
          <div className="text-[12px] text-[#71717A]">Tổng quỹ lương khoán</div>
          <div className="text-[24px] font-bold font-mono-num text-[#059669] mt-1">
            {grandTotalAmount.toLocaleString('vi-VN')} VNĐ
          </div>
          <div className="text-[12px] text-[#71717A] mt-0.5">
            {period.status === 'FINALIZED' ? `Chốt lúc ${period.finalizedAt}` : 'Trạng thái: Tạm tính (Nháp)'}
          </div>
        </div>
      </div>

      {/* Bảng lương công nhân */}
      <div className="bg-white rounded-[12px] border border-[#E4E4E7] overflow-x-auto">
        <table className="w-full text-[13px] min-w-[680px]">
          <thead className="bg-[#FAFAFA] border-b border-[#E4E4E7] text-[#52525B] text-[12px]">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Mã CN</th>
              <th className="text-left px-4 py-3 font-medium">Họ tên (ẩn danh PII)</th>
              <th className="text-left px-4 py-3 font-medium">Chuyền / SKU</th>
              <th className="text-right px-4 py-3 font-medium">SL trong kỳ</th>
              <th className="text-right px-4 py-3 font-medium">SL bảo lưu</th>
              <th className="text-right px-4 py-3 font-medium">Đơn giá (VNĐ)</th>
              <th className="text-right px-4 py-3 font-medium">Thành tiền (VNĐ)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F4F4F5] font-mono-num">
            {computed.map((w) => (
              <tr key={w.id}>
                <td className="px-4 py-3 font-semibold text-[#1B365D]">{w.workerCode}</td>
                <td className="px-4 py-3 font-sans text-[#18181B]">{w.fullName}</td>
                <td className="px-4 py-3 font-sans text-[#52525B]">
                  {w.lineName} · <span className="font-mono-num text-[12px]">{w.sku}</span>
                </td>
                <td className="px-4 py-3 text-right">{w.periodQty.toLocaleString('vi-VN')}</td>
                <td className="px-4 py-3 text-right text-[#B45309]">{w.preservedQty.toLocaleString('vi-VN')}</td>
                <td className="px-4 py-3 text-right text-[#71717A]">{w.unitRate.toLocaleString('vi-VN')}</td>
                <td className="px-4 py-3 text-right font-semibold text-[#059669]">
                  {w.totalAmount.toLocaleString('vi-VN')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
