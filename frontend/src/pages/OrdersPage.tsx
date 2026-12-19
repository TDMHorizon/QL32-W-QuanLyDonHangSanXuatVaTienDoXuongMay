import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../lib/api';

interface OrderItem {
  id: number;
  orderedQty: number;
  producedQty: number;
  product: { sku: string; name: string };
}

interface Order {
  id: number;
  orderCode: string;
  customerName: string;
  dueDate: string;
  status: string;
  adjustmentReason?: string;
  totalOrdered: number;
  totalProduced: number;
  progressPct: number;
  items: OrderItem[];
}

export default function OrdersPage() {
  const { hasRole } = useAuth();
  const canEdit = hasRole('ADMIN', 'PLANNER');
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState('');
  const [adjusting, setAdjusting] = useState<Order | null>(null);
  const [dueDate, setDueDate] = useState('');
  const [reason, setReason] = useState('');

  async function load() {
    try {
      const res = await apiRequest<{ data: Order[] }>('/orders');
      setOrders(res.data);
    } catch (err: any) {
      setError(err.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleAdjust(e: React.FormEvent) {
    e.preventDefault();
    if (!adjusting) return;
    setError('');
    try {
      await apiRequest(`/orders/${adjusting.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ dueDate, adjustmentReason: reason }),
      });
      setAdjusting(null);
      setReason('');
      load();
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Quản lý Đơn hàng & Biến động (E2)</h1>
        <p className="text-sm text-slate-500">Theo dõi tiến độ đơn hàng và kiểm soát điều chỉnh biến động có lý do audit.</p>
      </div>

      {error && <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">{error}</div>}

      <div className="grid gap-4">
        {orders.map((o) => (
          <div key={o.id} className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-bold text-slate-900 mr-2">{o.orderCode}</span>
                <span className="text-sm text-slate-600">{o.customerName}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-semibold">
                  {o.status}
                </span>
                <span className="text-xs text-slate-500">Hạn giao: {o.dueDate.slice(0, 10)}</span>
                {canEdit && (
                  <button
                    onClick={() => {
                      setAdjusting(o);
                      setDueDate(o.dueDate.slice(0, 10));
                    }}
                    className="px-3 py-1 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-medium"
                  >
                    Điều chỉnh biến động
                  </button>
                )}
              </div>
            </div>

            <div className="w-full bg-slate-100 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${Math.min(100, o.progressPct)}%` }} />
            </div>
            <div className="text-xs text-slate-600 flex justify-between">
              <span>Tiến độ: {o.totalProduced} / {o.totalOrdered} SP ({o.progressPct}%)</span>
              {o.adjustmentReason && <span className="italic text-amber-700">Lý do ĐC: {o.adjustmentReason}</span>}
            </div>
          </div>
        ))}
      </div>

      {adjusting && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <form onSubmit={handleAdjust} className="bg-white rounded-xl max-w-md w-full p-5 space-y-4">
            <h2 className="font-bold text-slate-900">Điều chỉnh biến động — {adjusting.orderCode}</h2>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Hạn giao mới</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Lý do biến động (bắt buộc)</label>
              <textarea
                required
                minLength={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="VD: Khách gia hạn giao thêm 3 ngày do trễ vải"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                rows={3}
              />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setAdjusting(null)} className="px-3 py-2 text-sm rounded-lg border">
                Hủy
              </button>
              <button type="submit" className="px-4 py-2 text-sm rounded-lg bg-blue-600 text-white font-medium">
                Lưu điều chỉnh
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
