import { AlertTriangle, CheckCircle2, Lock, Plus, Users } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../lib/api';
import {
  INITIAL_HOURLY_OUTPUTS,
  INITIAL_WORKER_ALLOCATIONS,
  MockHourlyOutput,
  MockWorkerAllocation,
} from '../lib/mockFallback';

const TIME_SLOTS = ['07:30–09:30', '09:30–11:30', '13:00–15:00', '15:00–17:00', '18:00–21:00'];

export default function HourlyOutputPage() {
  const { hasRole } = useAuth();
  const isAdmin = hasRole('ADMIN');

  const [tab, setTab] = useState<'hourly' | 'shift'>('hourly');
  const [usingFallback, setUsingFallback] = useState(false);

  const [plans, setPlans] = useState<any[]>([]);
  const [outputs, setOutputs] = useState<MockHourlyOutput[]>(INITIAL_HOURLY_OUTPUTS);
  const [allocations, setAllocations] = useState<MockWorkerAllocation[]>(INITIAL_WORKER_ALLOCATIONS);
  const [shiftConfirmed, setShiftConfirmed] = useState(false);

  // Form chọn bậc thang 3 chạm (Mã hàng -> Đơn -> Kế hoạch)
  const [selectedSku, setSelectedSku] = useState('');
  const [selectedOrder, setSelectedOrder] = useState('');
  const [selectedLine, setSelectedLine] = useState('Chuyền 1');
  const [timeSlot, setTimeSlot] = useState('15:00–17:00');
  const [goodQty, setGoodQty] = useState('120');
  const [defectQty, setDefectQty] = useState('2');
  const [workerCount, setWorkerCount] = useState('12');

  const [notice, setNotice] = useState<{ tone: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    apiRequest<{ data: any[] }>('/plans')
      .then((r) => {
        if (r.data?.length) setPlans(r.data);
      })
      .catch(() => {});

    apiRequest<{ data: MockHourlyOutput[] }>('/hourly-outputs')
      .then((r) => {
        if (Array.isArray(r.data)) setOutputs(r.data);
      })
      .catch(() => setUsingFallback(true));
  }, []);

  const skuOptions = useMemo(() => {
    const fromPlans = plans.map((p) => p.orderItem?.product?.sku).filter(Boolean);
    return Array.from(new Set([...fromPlans, 'SKU-PL01', 'SKU-SM02', 'SKU-QK03']));
  }, [plans]);

  const orderOptions = useMemo(() => {
    const fromPlans = plans
      .filter((p) => !selectedSku || p.orderItem?.product?.sku === selectedSku)
      .map((p) => p.orderItem?.order?.orderCode)
      .filter(Boolean);
    return Array.from(new Set([...fromPlans, 'DH-041', 'DH-042', 'DH-044']));
  }, [plans, selectedSku]);

  const shiftTargetTotal = useMemo(() => {
    const lineOutputs = outputs.filter((o) => o.lineName === 'Chuyền 1');
    return lineOutputs.reduce((sum, o) => sum + o.goodQty, 0);
  }, [outputs]);

  const allocatedTotal = useMemo(
    () => allocations.reduce((sum, w) => sum + Number(w.shiftQty || 0), 0),
    [allocations],
  );
  const diffQty = allocatedTotal - shiftTargetTotal;

  function showNotice(tone: 'ok' | 'err', text: string) {
    setNotice({ tone, text });
    setTimeout(() => setNotice(null), 3600);
  }

  async function handleAddHourly(e: React.FormEvent) {
    e.preventDefault();
    const g = Number(goodQty);
    const d = Number(defectQty);
    const w = Number(workerCount);
    if (!Number.isFinite(g) || g < 0 || !Number.isFinite(w) || w <= 0) {
      showNotice('err', 'Vui lòng nhập SL đạt ≥ 0 và số công nhân > 0.');
      return;
    }

    const sku = selectedSku || skuOptions[0] || 'SKU-PL01';
    const orderCode = selectedOrder || orderOptions[0] || 'DH-041';

    try {
      const res = await apiRequest<{ data: MockHourlyOutput }>('/hourly-outputs', {
        method: 'POST',
        body: JSON.stringify({ sku, orderCode, lineName: selectedLine, timeSlot, goodQty: g, defectQty: d, workerCount: w }),
      });
      setOutputs((prev) => [res.data, ...prev]);
      showNotice('ok', `Đã lưu nháp khung ${timeSlot} (${g} SP đạt).`);
    } catch {
      const newItem: MockHourlyOutput = {
        id: Date.now(),
        planId: 999,
        lineName: selectedLine,
        orderCode,
        sku,
        timeSlot,
        hours: 2,
        goodQty: g,
        defectQty: d,
        workerCount: w,
        status: 'DRAFT',
      };
      setOutputs((prev) => [newItem, ...prev]);
      setUsingFallback(true);
      showNotice('ok', `Đã lưu nháp khung ${timeSlot} (${g} SP đạt · ${d} lỗi).`);
    }
  }

  async function handleConfirmHourly(item: MockHourlyOutput) {
    try {
      await apiRequest(`/hourly-outputs/${item.id}/confirm`, { method: 'POST' });
    } catch {
      // Fallback demo state
    }
    setOutputs((prev) => prev.map((o) => (o.id === item.id ? { ...o, status: 'CONFIRMED' } : o)));
    showNotice('ok', `Đã chốt khung ${item.timeSlot}. Bản ghi đã khóa (409 nếu sửa lại).`);
  }

  function handleAttemptEditLocked(item: MockHourlyOutput) {
    if (!isAdmin) {
      showNotice('err', `409 Conflict: Khung ${item.timeSlot} đã chốt khóa. Chỉ Admin được mở khóa kèm lý do.`);
      return;
    }
    setOutputs((prev) => prev.map((o) => (o.id === item.id ? { ...o, status: 'DRAFT' } : o)));
    showNotice('ok', `Admin đã mở khóa khung ${item.timeSlot} về trạng thái Nháp.`);
  }

  function handleChangeAllocation(id: number, value: string) {
    if (shiftConfirmed) return;
    const qty = Math.max(0, Number(value) || 0);
    setAllocations((prev) => prev.map((w) => (w.id === id ? { ...w, shiftQty: qty } : w)));
  }

  function handleConfirmShiftAllocation() {
    if (diffQty !== 0) {
      showNotice(
        'err',
        `Tổng phân bổ (${allocatedTotal} SP) chưa khớp tổng SL đạt ca (${shiftTargetTotal} SP). Lệch ${diffQty > 0 ? '+' : ''}${diffQty} SP.`,
      );
      return;
    }
    setShiftConfirmed(true);
    showNotice('ok', `Đã chốt phân bổ cuối ca Chuyền 1 (${allocatedTotal} SP).`);
  }

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[21px] font-semibold text-[#18181B] tracking-tight">
            Nhập sản lượng 2 tầng (Mobile ≥ 375px)
          </h1>
          <p className="text-[13px] text-[#71717A] mt-0.5">
            Tầng 1: SL giờ cấp chuyền · Tầng 2: Phân bổ SL cuối ca theo công nhân.
          </p>
        </div>
        {usingFallback && (
          <span className="px-2.5 py-1 rounded-[6px] bg-amber-50 border border-amber-200 text-[11px] font-medium text-[#B45309]">
            Dữ liệu mô phỏng (chờ BE 4.2.1)
          </span>
        )}
      </div>

      {notice && (
        <div
          className={`px-4 py-2.5 rounded-[8px] border text-[13px] font-medium ${
            notice.tone === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-[#059669]'
              : 'bg-red-50 border-red-200 text-[#DC2626]'
          }`}
        >
          {notice.text}
        </div>
      )}

      {/* Segmented tabs chuẩn Mobile 375px */}
      <div className="inline-flex p-1 rounded-[10px] bg-[#EAEAE7] border border-[#E4E4E7] w-full sm:w-auto">
        <button
          onClick={() => setTab('hourly')}
          className={`flex-1 sm:flex-none px-4 py-2 rounded-[7px] text-[13px] font-medium transition ${
            tab === 'hourly' ? 'bg-white text-[#18181B] shadow-sm' : 'text-[#52525B]'
          }`}
        >
          1. SL giờ cấp chuyền
        </button>
        <button
          onClick={() => setTab('shift')}
          className={`flex-1 sm:flex-none px-4 py-2 rounded-[7px] text-[13px] font-medium transition ${
            tab === 'shift' ? 'bg-white text-[#18181B] shadow-sm' : 'text-[#52525B]'
          }`}
        >
          2. Phân bổ SL cuối ca
        </button>
      </div>

      {tab === 'hourly' ? (
        <div className="space-y-5">
          {/* Form chọn bậc thang 3 chạm */}
          <form onSubmit={handleAddHourly} className="bg-white rounded-[12px] border border-[#E4E4E7] p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-semibold text-[#18181B]">Ghi nhận SL giờ (3 chạm)</h2>
              <span className="font-mono-num text-[11px] text-[#71717A]">WBS 4.2.2 · E4</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[12px] text-[#52525B] mb-1">Bước 1 · Mã hàng (SKU)</label>
                <select
                  value={selectedSku || skuOptions[0]}
                  onChange={(e) => {
                    setSelectedSku(e.target.value);
                    setSelectedOrder('');
                  }}
                  className="w-full rounded-[8px] border border-[#E4E4E7] bg-white px-3 py-2 text-[13px] focus:outline-none focus:border-[#1B365D]"
                >
                  {skuOptions.map((sku) => (
                    <option key={sku} value={sku}>
                      {sku}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[12px] text-[#52525B] mb-1">Bước 2 · Đơn hàng</label>
                <select
                  value={selectedOrder || orderOptions[0]}
                  onChange={(e) => setSelectedOrder(e.target.value)}
                  className="w-full rounded-[8px] border border-[#E4E4E7] bg-white px-3 py-2 text-[13px] focus:outline-none focus:border-[#1B365D]"
                >
                  {orderOptions.map((code) => (
                    <option key={code} value={code}>
                      {code}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[12px] text-[#52525B] mb-1">Bước 3 · Chuyền & khung giờ</label>
                <div className="grid grid-cols-2 gap-1.5">
                  <select
                    value={selectedLine}
                    onChange={(e) => setSelectedLine(e.target.value)}
                    className="rounded-[8px] border border-[#E4E4E7] bg-white px-2 py-2 text-[12px]"
                  >
                    <option>Chuyền 1</option>
                    <option>Chuyền 2</option>
                    <option>Chuyền 3</option>
                  </select>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="rounded-[8px] border border-[#E4E4E7] bg-white px-2 py-2 text-[12px] font-mono-num"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[12px] text-[#52525B] mb-1">SL đạt chuẩn</label>
                <input
                  type="number"
                  min={0}
                  value={goodQty}
                  onChange={(e) => setGoodQty(e.target.value)}
                  className="w-full rounded-[8px] border border-[#E4E4E7] px-3 py-2.5 text-[15px] font-mono-num font-semibold focus:outline-none focus:border-[#1B365D]"
                />
              </div>
              <div>
                <label className="block text-[12px] text-[#52525B] mb-1">SL lỗi tổng</label>
                <input
                  type="number"
                  min={0}
                  value={defectQty}
                  onChange={(e) => setDefectQty(e.target.value)}
                  className="w-full rounded-[8px] border border-[#E4E4E7] px-3 py-2.5 text-[15px] font-mono-num font-semibold focus:outline-none focus:border-[#1B365D]"
                />
              </div>
              <div>
                <label className="block text-[12px] text-[#52525B] mb-1">Số CN có mặt</label>
                <input
                  type="number"
                  min={1}
                  value={workerCount}
                  onChange={(e) => setWorkerCount(e.target.value)}
                  className="w-full rounded-[8px] border border-[#E4E4E7] px-3 py-2.5 text-[15px] font-mono-num font-semibold focus:outline-none focus:border-[#1B365D]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] bg-[#1B365D] hover:bg-[#142947] text-white text-[13px] font-medium"
            >
              <Plus className="w-4 h-4" />
              Lưu nháp khung giờ
            </button>
          </form>

          {/* Danh sách bản ghi SL giờ */}
          <div className="bg-white rounded-[12px] border border-[#E4E4E7] overflow-hidden">
            <div className="px-4 py-3 border-b border-[#F4F4F5] flex items-center justify-between">
              <h3 className="text-[14px] font-semibold text-[#18181B]">Các khung giờ đã ghi nhận</h3>
              <span className="text-[12px] text-[#71717A] font-mono-num">{outputs.length} bản ghi</span>
            </div>
            <div className="divide-y divide-[#F4F4F5]">
              {outputs.map((item) => (
                <div key={item.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-num font-semibold text-[13px] text-[#18181B]">
                        {item.timeSlot}
                      </span>
                      <span className="text-[12px] text-[#52525B]">{item.lineName}</span>
                      <span className="px-2 py-0.5 rounded bg-[#F4F4F5] font-mono-num text-[11px] text-[#18181B]">
                        {item.orderCode} · {item.sku}
                      </span>
                      {item.status === 'CONFIRMED' ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#DC2626]">
                          <Lock className="w-3 h-3" /> Đã chốt khóa
                        </span>
                      ) : (
                        <span className="text-[11px] font-medium text-[#B45309]">Nháp</span>
                      )}
                    </div>
                    <div className="text-[12px] text-[#71717A] font-mono-num">
                      Đạt: <strong className="text-[#059669]">{item.goodQty} SP</strong> · Lỗi: {item.defectQty} SP · {item.workerCount} CN · NS:{' '}
                      {(item.goodQty / (item.hours * item.workerCount)).toFixed(2)} SP/giờ công
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.status === 'DRAFT' ? (
                      <button
                        onClick={() => handleConfirmHourly(item)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] bg-[#1B365D] hover:bg-[#142947] text-white text-[12px] font-medium"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Chốt khóa
                      </button>
                    ) : (
                      <button
                        onClick={() => handleAttemptEditLocked(item)}
                        className="px-3 py-1.5 rounded-[7px] border border-[#E4E4E7] hover:bg-[#FAFAFA] text-[12px] font-medium text-[#52525B]"
                      >
                        {isAdmin ? 'Mở khóa (Admin)' : 'Thử sửa (409)'}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-[12px] border border-[#E4E4E7] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-[15px] font-semibold text-[#18181B] flex items-center gap-2">
                <Users className="w-4 h-4 text-[#1B365D]" />
                Phân bổ SL cuối ca · Chuyền 1
              </h2>
              <p className="text-[12px] text-[#71717A] mt-0.5">
                Ràng buộc bắt buộc: Tổng phân bổ công nhân phải khớp đúng tổng SL đạt của ca.
              </p>
            </div>
            <div className="text-right font-mono-num">
              <div className="text-[11px] text-[#71717A]">Tổng phân bổ / Tổng ca</div>
              <div className={`text-[15px] font-bold ${diffQty === 0 ? 'text-[#059669]' : 'text-[#DC2626]'}`}>
                {allocatedTotal} / {shiftTargetTotal} SP
              </div>
            </div>
          </div>

          {diffQty !== 0 && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-[8px] bg-amber-50 border border-amber-200 text-[12px] text-[#B45309]">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>
                Đang lệch <strong className="font-mono-num">{diffQty > 0 ? `+${diffQty}` : diffQty} SP</strong> so với tổng SL đạt ca ({shiftTargetTotal} SP). Cần cân bằng trước khi chốt.
              </span>
            </div>
          )}

          <div className="divide-y divide-[#F4F4F5] border border-[#E4E4E7] rounded-[10px] overflow-hidden">
            {allocations.map((w) => (
              <div key={w.id} className="px-4 py-3 flex items-center justify-between gap-3 bg-white">
                <div>
                  <div className="text-[13px] font-medium text-[#18181B]">{w.fullName}</div>
                  <div className="text-[11px] text-[#71717A] font-mono-num">
                    {w.workerCode} · {w.sku}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={0}
                    disabled={shiftConfirmed}
                    value={w.shiftQty}
                    onChange={(e) => handleChangeAllocation(w.id, e.target.value)}
                    className="w-24 rounded-[7px] border border-[#E4E4E7] px-2.5 py-1.5 text-right font-mono-num text-[14px] font-semibold disabled:bg-[#F5F5F3]"
                  />
                  <span className="text-[12px] text-[#71717A]">SP</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[12px] text-[#71717A]">
              {shiftConfirmed ? 'Đã chốt khóa cuối ca — đồng bộ sang Kỳ lương khoán.' : 'Chưa chốt — vẫn chỉnh sửa phân bổ được.'}
            </span>
            <button
              disabled={shiftConfirmed}
              onClick={handleConfirmShiftAllocation}
              className="px-4 py-2 rounded-[8px] bg-[#1B365D] hover:bg-[#142947] text-white text-[13px] font-medium disabled:opacity-50"
            >
              {shiftConfirmed ? 'Đã chốt ca' : 'Chốt phân bổ cuối ca'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
