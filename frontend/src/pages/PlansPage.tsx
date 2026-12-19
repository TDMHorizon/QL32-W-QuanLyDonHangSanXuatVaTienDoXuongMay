import { useEffect, useState } from 'react';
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
  const [plans, setPlans] = useState<Plan[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest<{ data: Plan[] }>('/plans')
      .then((res) => setPlans(res.data))
      .catch((err: any) => setError(err.message));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Kế hoạch Chuyền & Ca (E3)</h1>
        <p className="text-sm text-slate-500">Phân bổ mã hàng vào chuyền theo ngày + ca làm việc.</p>
      </div>

      {error && <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">{error}</div>}

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
            <tr>
              <th className="px-4 py-3">Ngày</th>
              <th className="px-4 py-3">Chuyền</th>
              <th className="px-4 py-3">Ca</th>
              <th className="px-4 py-3">Đơn / Mã hàng</th>
              <th className="px-4 py-3 text-right">Mục tiêu ca (SP)</th>
              <th className="px-4 py-3">Trạng thái</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {plans.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50">
                <td className="px-4 py-3">{p.planDate.slice(0, 10)}</td>
                <td className="px-4 py-3 font-medium">{p.productionLine.name}</td>
                <td className="px-4 py-3">{p.shift.name}</td>
                <td className="px-4 py-3">
                  <span className="font-semibold text-blue-700">{p.orderItem.order.orderCode}</span> · {p.orderItem.product.sku}
                </td>
                <td className="px-4 py-3 text-right font-semibold">{p.targetQty}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full text-xs bg-emerald-50 text-emerald-700 font-medium">{p.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
