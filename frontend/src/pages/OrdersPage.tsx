import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../lib/api';

interface Product {
  id: number;
  sku: string;
  name: string;
}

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
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Create order modal state
  const [creating, setCreating] = useState(false);
  const [newOrder, setNewOrder] = useState({
    orderCode: '',
    customerName: '',
    dueDate: '2027-01-05',
    productId: '',
    orderedQty: '200',
  });

  // Adjust order modal state
  const [adjusting, setAdjusting] = useState<Order | null>(null);
  const [dueDate, setDueDate] = useState('');
  const [statusVal, setStatusVal] = useState('');
  const [reason, setReason] = useState('');
  const [itemQtys, setItemQtys] = useState<Record<number, string>>({});

  async function load() {
    try {
      const [ordRes, prodRes] = await Promise.all([
        apiRequest<{ data: Order[] }>('/orders'),
        apiRequest<{ data: Product[] }>('/products'),
      ]);
      setOrders(ordRes.data);
      setProducts(prodRes.data);
      if (prodRes.data.length > 0 && !newOrder.productId) {
        setNewOrder((prev) => ({ ...prev, productId: String(prodRes.data[0].id) }));
      }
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
      await apiRequest('/orders', {
        method: 'POST',
        body: JSON.stringify({
          orderCode: newOrder.orderCode.trim(),
          customerName: newOrder.customerName.trim(),
          dueDate: newOrder.dueDate,
          items: [
            {
              productId: Number(newOrder.productId),
              orderedQty: Number(newOrder.orderedQty),
            },
          ],
        }),
      });
      setCreating(false);
      setNewOrder((prev) => ({ ...prev, orderCode: '', customerName: '', orderedQty: '200' }));
      setSuccess('Đã tạo đơn hàng mới thành công.');
      load();
    } catch (err: any) {
      setError(err.message);
    }
  }

  async function handleAdjust(e: React.FormEvent) {
    e.preventDefault();
    if (!adjusting) return;
    setError('');
    setSuccess('');
    try {
      const itemsPayload = adjusting.items.map((it) => ({
        orderItemId: it.id,
        orderedQty: Number(itemQtys[it.id] ?? it.orderedQty),
      }));
      await apiRequest(`/orders/${adjusting.id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          dueDate,
          status: statusVal || undefined,
          adjustmentReason: reason,
          items: itemsPayload,
        }),
      });
      setAdjusting(null);
      setReason('');
      setSuccess(`Đã cập nhật biến động đơn ${adjusting.orderCode}.`);
      load();
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[21px] font-semibold text-[#18181B]">Quản lý Đơn hàng & Biến động (E2)</h1>
          <p className="text-[13px] text-[#71717A]">
            Theo dõi tiến độ đơn hàng và kiểm soát biến động có lý do audit (chặn SL mới &lt; SL đã may trả 409).
          </p>
        </div>
        {canEdit && (
          <button
            onClick={() => setCreating(true)}
            className="px-4 py-2 rounded-[8px] bg-[#1B365D] hover:bg-[#142947] text-white text-[13px] font-medium"
          >
            + Tạo đơn hàng
          </button>
        )}
      </div>

      {error && (
        <div className="p-3 rounded-[8px] bg-red-50 text-[#B91C1C] text-[13px] border border-red-200">{error}</div>
      )}
      {success && (
        <div className="p-3 rounded-[8px] bg-emerald-50 text-[#059669] text-[13px] border border-emerald-200">
          {success}
        </div>
      )}

      <div className="grid gap-4">
        {orders.map((o) => (
          <div key={o.id} className="bg-white rounded-[12px] border border-[#E4E4E7] p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-bold text-[#18181B] mr-2 font-mono-num">{o.orderCode}</span>
                <span className="text-[13px] text-[#52525B]">{o.customerName}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#EEF2F7] text-[#1B365D] font-semibold font-mono-num">
                  {o.status}
                </span>
                <span className="text-[12px] text-[#71717A] font-mono-num">Hạn giao: {o.dueDate.slice(0, 10)}</span>
                {canEdit && (
                  <button
                    onClick={() => {
                      setError('');
                      setAdjusting(o);
                      setDueDate(o.dueDate.slice(0, 10));
                      setStatusVal(o.status);
                      setReason('');
                      const initQtys: Record<number, string> = {};
                      o.items.forEach((it) => {
                        initQtys[it.id] = String(it.orderedQty);
                      });
                      setItemQtys(initQtys);
                    }}
                    className="px-3 py-1 rounded-[8px] border border-[#E4E4E7] hover:bg-[#FAFAFA] text-[12px] font-medium text-[#18181B]"
                  >
                    Điều chỉnh biến động
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-[12px] text-[#52525B]">
              {o.items.map((it) => (
                <span
                  key={it.id}
                  className="px-2.5 py-1 rounded-[6px] bg-[#F5F5F3] border border-[#E4E4E7] font-mono-num"
                >
                  {it.product.sku}: {it.producedQty}/{it.orderedQty} SP
                </span>
              ))}
            </div>

            <div className="w-full bg-[#F4F4F5] rounded-full h-2">
              <div
                className="bg-[#1B365D] h-2 rounded-full"
                style={{ width: `${Math.min(100, o.progressPct)}%` }}
              />
            </div>
            <div className="text-[12px] text-[#52525B] flex flex-wrap justify-between gap-2">
              <span className="font-mono-num">
                Tiến độ tổng: {o.totalProduced} / {o.totalOrdered} SP ({o.progressPct}%)
              </span>
              {o.adjustmentReason && (
                <span className="italic text-[#B45309]">Lý do ĐC: {o.adjustmentReason}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal Tạo đơn hàng mới */}
      {creating && (
        <div className="fixed inset-0 bg-black/35 flex items-center justify-center p-4 z-50">
          <form onSubmit={handleCreate} className="bg-white rounded-[12px] border border-[#E4E4E7] max-w-md w-full p-5 space-y-4">
            <h2 className="font-semibold text-[16px] text-[#18181B]">Tạo đơn hàng sản xuất mới</h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[12px] font-medium text-[#52525B] mb-1">Mã đơn hàng</label>
                <input
                  required
                  placeholder="VD: DH-2026-002"
                  value={newOrder.orderCode}
                  onChange={(e) => setNewOrder({ ...newOrder, orderCode: e.target.value })}
                  className="w-full rounded-[8px] border border-[#E4E4E7] px-3 py-2 text-[13px] font-mono-num"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#52525B] mb-1">Hạn giao</label>
                <input
                  type="date"
                  required
                  value={newOrder.dueDate}
                  onChange={(e) => setNewOrder({ ...newOrder, dueDate: e.target.value })}
                  className="w-full rounded-[8px] border border-[#E4E4E7] px-3 py-2 text-[13px]"
                />
              </div>
            </div>
            <div>
              <label className="block text-[12px] font-medium text-[#52525B] mb-1">Khách hàng (ẩn danh PII)</label>
              <input
                required
                placeholder="VD: Khách hàng KH-02"
                value={newOrder.customerName}
                onChange={(e) => setNewOrder({ ...newOrder, customerName: e.target.value })}
                className="w-full rounded-[8px] border border-[#E4E4E7] px-3 py-2 text-[13px]"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label className="block text-[12px] font-medium text-[#52525B] mb-1">Mã hàng (SKU)</label>
                <select
                  required
                  value={newOrder.productId}
                  onChange={(e) => setNewOrder({ ...newOrder, productId: e.target.value })}
                  className="w-full rounded-[8px] border border-[#E4E4E7] px-3 py-2 text-[13px] bg-white"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.sku} — {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#52525B] mb-1">SL đặt</label>
                <input
                  type="number"
                  min={1}
                  required
                  value={newOrder.orderedQty}
                  onChange={(e) => setNewOrder({ ...newOrder, orderedQty: e.target.value })}
                  className="w-full rounded-[8px] border border-[#E4E4E7] px-3 py-2 text-[13px] font-mono-num"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCreating(false)}
                className="px-3.5 py-2 text-[13px] rounded-[8px] border border-[#E4E4E7] hover:bg-[#FAFAFA]"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-[13px] rounded-[8px] bg-[#1B365D] hover:bg-[#142947] text-white font-medium"
              >
                Tạo đơn hàng
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal Điều chỉnh biến động */}
      {adjusting && (
        <div className="fixed inset-0 bg-black/35 flex items-center justify-center p-4 z-50">
          <form onSubmit={handleAdjust} className="bg-white rounded-[12px] border border-[#E4E4E7] max-w-md w-full p-5 space-y-4">
            <h2 className="font-semibold text-[16px] text-[#18181B]">
              Điều chỉnh biến động — <span className="font-mono-num">{adjusting.orderCode}</span>
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[12px] font-medium text-[#52525B] mb-1">Hạn giao mới</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full rounded-[8px] border border-[#E4E4E7] px-3 py-2 text-[13px]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#52525B] mb-1">Trạng thái</label>
                <select
                  value={statusVal}
                  onChange={(e) => setStatusVal(e.target.value)}
                  className="w-full rounded-[8px] border border-[#E4E4E7] px-3 py-2 text-[13px] bg-white"
                >
                  <option value="NEW">NEW</option>
                  <option value="IN_PRODUCTION">IN_PRODUCTION</option>
                  <option value="COMPLETED">COMPLETED</option>
                  <option value="CANCELLED">CANCELLED (bảo lưu SL)</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[12px] font-medium text-[#52525B]">
                Số lượng đặt mới (phải ≥ SL đã may, nếu nhỏ hơn API trả 409)
              </label>
              {adjusting.items.map((it) => (
                <div key={it.id} className="flex items-center justify-between gap-2 text-[12px]">
                  <span className="font-mono-num text-[#52525B]">
                    {it.product.sku} (đã may: {it.producedQty})
                  </span>
                  <input
                    type="number"
                    min={1}
                    value={itemQtys[it.id] ?? String(it.orderedQty)}
                    onChange={(e) => setItemQtys({ ...itemQtys, [it.id]: e.target.value })}
                    className="w-28 rounded-[8px] border border-[#E4E4E7] px-2.5 py-1.5 text-[13px] font-mono-num text-right"
                  />
                </div>
              ))}
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#52525B] mb-1">Lý do biến động (bắt buộc)</label>
              <textarea
                required
                minLength={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="VD: Khách gia hạn giao thêm 3 ngày do trễ vải"
                className="w-full rounded-[8px] border border-[#E4E4E7] px-3 py-2 text-[13px]"
                rows={2}
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setAdjusting(null)}
                className="px-3.5 py-2 text-[13px] rounded-[8px] border border-[#E4E4E7]"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-[13px] rounded-[8px] bg-[#1B365D] hover:bg-[#142947] text-white font-medium"
              >
                Lưu điều chỉnh
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
