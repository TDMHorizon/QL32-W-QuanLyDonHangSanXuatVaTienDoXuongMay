import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../lib/api';

interface Product {
  id: number;
  sku: string;
  name: string;
  unit: string;
  standardProductivity: string;
  unitPieceRate: string;
}

export default function ProductsPage() {
  const { hasRole } = useAuth();
  const canEdit = hasRole('ADMIN', 'PLANNER');
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ sku: '', name: '', unit: 'Cái', standardProductivity: '4.5', unitPieceRate: '18000' });

  async function load() {
    try {
      const res = await apiRequest<{ data: Product[] }>('/products');
      setProducts(res.data);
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
    try {
      await apiRequest('/products', {
        method: 'POST',
        body: JSON.stringify({
          sku: form.sku,
          name: form.name,
          unit: form.unit,
          standardProductivity: Number(form.standardProductivity),
          unitPieceRate: Number(form.unitPieceRate),
        }),
      });
      setForm({ sku: '', name: '', unit: 'Cái', standardProductivity: '4.5', unitPieceRate: '18000' });
      load();
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Danh mục Mã hàng dùng chung (E2)</h1>
        <p className="text-sm text-slate-500">Quản lý SKU, năng suất định mức (SP/giờ công) và đơn giá khoán chuẩn.</p>
      </div>

      {error && <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">{error}</div>}

      {canEdit && (
        <form onSubmit={handleCreate} className="bg-white p-4 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-5 gap-3">
          <input
            placeholder="Mã SKU (vd: SM-03)"
            required
            value={form.sku}
            onChange={(e) => setForm({ ...form, sku: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            placeholder="Tên sản phẩm"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm sm:col-span-2"
          />
          <input
            type="number"
            step="0.1"
            placeholder="NS định mức"
            required
            value={form.standardProductivity}
            onChange={(e) => setForm({ ...form, standardProductivity: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Đơn giá (VNĐ)"
              required
              value={form.unitPieceRate}
              onChange={(e) => setForm({ ...form, unitPieceRate: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <button className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium shrink-0">
              Thêm
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
            <tr>
              <th className="px-4 py-3">Mã SKU</th>
              <th className="px-4 py-3">Tên mã hàng</th>
              <th className="px-4 py-3">ĐVT</th>
              <th className="px-4 py-3 text-right">NS định mức (SP/h)</th>
              <th className="px-4 py-3 text-right">Đơn giá khoán (VNĐ)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-semibold text-blue-700">{p.sku}</td>
                <td className="px-4 py-3">{p.name}</td>
                <td className="px-4 py-3">{p.unit}</td>
                <td className="px-4 py-3 text-right">{Number(p.standardProductivity).toFixed(1)}</td>
                <td className="px-4 py-3 text-right font-medium">{Number(p.unitPieceRate).toLocaleString('vi-VN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
