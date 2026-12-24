import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../lib/api';

export default function WorkerProfilePage() {
  const { user } = useAuth();
  const [outputs, setOutputs] = useState<any[]>([]);
  const [payslips, setPayslips] = useState<any[]>([]);

  useEffect(() => {
    apiRequest<{ data: any[] }>('/me/outputs').then((r) => setOutputs(r.data)).catch(() => {});
    apiRequest<{ data: any[] }>('/me/payslips').then((r) => setPayslips(r.data)).catch(() => {});
  }, []);

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Trang Cá nhân Công nhân (Chỉ đọc)</h1>
        <p className="text-sm text-slate-500">Xin chào, {user?.fullName} — tra cứu sản lượng ca & phiếu lương khoán cá nhân.</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="font-semibold text-slate-800 mb-2">Sản lượng ca gần nhất</h2>
        {outputs.length === 0 ? (
          <p className="text-sm text-slate-500">Chưa có bản ghi sản lượng cuối ca nào được chốt.</p>
        ) : (
          <ul className="divide-y divide-slate-100 text-sm">
            {outputs.map((o) => (
              <li key={o.id} className="py-2 flex justify-between">
                <span>{o.productionPlan?.orderItem?.product?.sku} — {o.productionPlan?.shift?.name}</span>
                <span className="font-semibold text-blue-700">{o.goodQty} SP</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="font-semibold text-slate-800 mb-2">Phiếu lương khoán theo kỳ</h2>
        {payslips.length === 0 ? (
          <p className="text-sm text-slate-500">Chưa có kỳ lương khoán nào được chốt.</p>
        ) : (
          <ul className="divide-y divide-slate-100 text-sm">
            {payslips.map((p) => (
              <li key={p.id} className="py-2 flex justify-between">
                <span>{p.payrollPeriod?.periodCode} ({p.product?.sku})</span>
                <span className="font-semibold text-emerald-700">{Number(p.totalAmount).toLocaleString('vi-VN')} VNĐ</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
