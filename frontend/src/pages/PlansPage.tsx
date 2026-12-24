import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../lib/api';

interface Plan {
  id: number;
  planDate: string;
  targetQty: number;
  status: string;
  productionLine: { code: string; name: string };
  shift: { code: string; name: string };
  orderItem: {
    order: { orderCode: string };
    product: { sku: string; name: string };
  };
}

export default function PlansPage() {
  const { hasRole } = useAuth();
  const canEdit = hasRole('ADMIN', 'PLANNER');
  const [plans, setPlans] = useState<Plan[]>([]);
  const [lines, setLines] = useState<any[]>([]);
  const [shifts, setShifts] = useState<any[]>([]);
  const [orderItems, setOrderItems] = useState<Array<{ id: number; label: string }>>([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [form, setForm] = useState({
    orderItemId: '',
    productionLineId: '',
    shiftId: '',
    planDate: '2026-12-24',
    targetQty: '100',
  });

  async function load() {
    try {
      const [pRes, lRes, sRes, oRes] = await Promise.all([
        apiRequest<{ data: Plan[] }>('/plans'),
        apiRequest<{ data: any[] }>('/lines'),
        apiRequest<{ data: any[] }>('/shifts'),
        apiRequest<{ data: any[] }>('/orders'),
      ]);
      setPlans(pRes.data);
      setLines(lRes.data);
      setShifts(sRes.data);

      const flatItems: Array<{ id: number; label: string }> = [];
      for (const o of oRes.data) {
        if (o.status === 'CANCELLED' || o.status === 'COMPLETED') continue;
        for (const it of o.items || []) {
          flatItems.push({
            id: it.id,
            label: `${o.orderCode} · ${it.product.sku} (${it.producedQty}/${it.orderedQty})`,
          });
        }
      }
      setOrderItems(flatItems);
      setForm((prev) => ({
        ...prev,
        orderItemId: prev.orderItemId || (flatItems[0] ? String(flatItems[0].id) : ''),
        productionLineId: prev.productionLineId || (lRes.data[0] ? String(lRes.data[0].id) : ''),
        shiftId: prev.shiftId || (sRes.data[0] ? String(sRes.data[0].id) : ''),
      }));
    } catch (err: any) {
      setError(err.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await apiRequest('/plans', {
        method: 'POST',
        body: JSON.stringify({
          orderItemId: Number(form.orderItemId),
          productionLineId: Number(form.productionLineId),
          shiftId: Number(form.shiftId),
          planDate: form.planDate,
          targetQty: Number(form.targetQty),
        }),
      });
      setSuccess('Đã lập kế hoạch phân bổ chuyền thành công.');
      load();
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[21px] font-semibold text-[#18181B]">Kế hoạch Chuyền & Ca (E3)</h1>
        <p className="text-[13px] text-[#71717A]">Phân bổ mã hàng vào chuyền theo ngày + ca làm việc.</p>
      </div>

      {error && (
        <div className="p-3 rounded-[8px] bg-red-50 text-[#B91C1C] text-[13px] border border-red-200">{error}</div>
      )}
      {success && (
        <div className="p-3 rounded-[8px] bg-emerald-50 text-[#059669] text-[13px] border border-emerald-200">
          {success}
        </div>
      )}

      {canEdit && (
        <form
          onSubmit={handleCreate}
          className="bg-white p-4 rounded-[12px] border border-[#E4E4E7] grid grid-cols-1 sm:grid-cols-6 gap-3 items-end"
        >
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-medium text-[#52525B] mb-1">Đơn hàng / Mã hàng</label>
            <select
              required
              value={form.orderItemId}
              onChange={(e) => setForm({ ...form, orderItemId: e.target.value })}
              className="w-full rounded-[8px] border border-[#E4E4E7] px-2.5 py-2 text-[13px] bg-white"
            >
              {orderItems.map((it) => (
                <option key={it.id} value={it.id}>
                  {it.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-medium text-[#52525B] mb-1">Chuyền may</label>
            <select
              required
              value={form.productionLineId}
              onChange={(e) => setForm({ ...form, productionLineId: e.target.value })}
              className="w-full rounded-[8px] border border-[#E4E4E7] px-2.5 py-2 text-[13px] bg-white"
            >
              {lines.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-medium text-[#52525B] mb-1">Ca làm việc</label>
            <select
              required
              value={form.shiftId}
              onChange={(e) => setForm({ ...form, shiftId: e.target.value })}
              className="w-full rounded-[8px] border border-[#E4E4E7] px-2.5 py-2 text-[13px] bg-white"
            >
              {shifts.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-medium text-[#52525B] mb-1">Ngày & Mục tiêu</label>
            <div className="flex gap-1.5">
              <input
                type="date"
                required
                value={form.planDate}
                onChange={(e) => setForm({ ...form, planDate: e.target.value })}
                className="w-full rounded-[8px] border border-[#E4E4E7] px-2 py-2 text-[12px]"
              />
              <input
                type="number"
                min={1}
                required
                value={form.targetQty}
                onChange={(e) => setForm({ ...form, targetQty: e.target.value })}
                className="w-20 rounded-[8px] border border-[#E4E4E7] px-2 py-2 text-[13px] font-mono-num"
              />
            </div>
          </div>
          <div>
            <button
              type="submit"
              className="w-full px-4 py-2 rounded-[8px] bg-[#1B365D] hover:bg-[#142947] text-white text-[13px] font-medium"
            >
              + Giao ca
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-[12px] border border-[#E4E4E7] overflow-x-auto">
        <table className="w-full text-[13px] text-left">
          <thead className="bg-[#FAFAFA] border-b border-[#E4E4E7] text-[#52525B]">
            <tr>
              <th className="px-4 py-3">Ngày</th>
              <th className="px-4 py-3">Chuyền</th>
              <th className="px-4 py-3">Ca</th>
              <th className="px-4 py-3">Đơn / Mã hàng</th>
              <th className="px-4 py-3 text-right">Mục tiêu ca (SP)</th>
              <th className="px-4 py-3">Trạng thái</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F4F4F5]">
            {plans.map((p) => (
              <tr key={p.id} className="hover:bg-[#FAFAFA]">
                <td className="px-4 py-3 font-mono-num">{p.planDate.slice(0, 10)}</td>
                <td className="px-4 py-3 font-medium">{p.productionLine.name}</td>
                <td className="px-4 py-3">{p.shift.name}</td>
                <td className="px-4 py-3 font-mono-num">
                  <span className="font-semibold text-[#1B365D]">{p.orderItem.order.orderCode}</span> · {p.orderItem.product.sku}
                </td>
                <td className="px-4 py-3 text-right font-semibold font-mono-num">{p.targetQty}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full text-[11px] bg-emerald-50 text-[#059669] font-medium font-mono-num">
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
