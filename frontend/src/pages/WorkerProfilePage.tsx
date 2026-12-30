import { Lock, UserCheck, Wallet } from 'lucide-react';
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

  const totalOutputQty = outputs.reduce((sum, o) => sum + Number(o.goodQty || 0), 0);
  const totalPayAmount = payslips.reduce((sum, p) => sum + Number(p.totalAmount || 0), 0);

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[21px] font-semibold text-[#18181B] tracking-tight flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-[#1B365D]" />
            Trang cá nhân công nhân
          </h1>
          <p className="text-[13px] text-[#71717A] mt-0.5">
            Xin chào, <strong className="text-[#18181B]">{user?.fullName}</strong> — tra cứu sản lượng ca & phiếu lương khoán cá nhân.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#F4F4F5] border border-[#E4E4E7] text-[11px] font-medium text-[#52525B]">
          <Lock className="w-3 h-3" /> Chỉ đọc (Read-only)
        </span>
      </div>

      {/* KPI cá nhân */}
      <div className="bg-white rounded-[12px] border border-[#E4E4E7] grid grid-cols-2 divide-x divide-[#F4F4F5]">
        <div className="p-5">
          <div className="text-[12px] text-[#71717A]">Tổng SL ca đã chốt</div>
          <div className="text-[24px] font-bold font-mono-num text-[#1B365D] mt-1">
            {totalOutputQty.toLocaleString('vi-VN')} SP
          </div>
        </div>
        <div className="p-5">
          <div className="text-[12px] text-[#71717A]">Tổng lương khoán đã chốt</div>
          <div className="text-[24px] font-bold font-mono-num text-[#059669] mt-1">
            {totalPayAmount.toLocaleString('vi-VN')} VNĐ
          </div>
        </div>
      </div>

      {/* Sản lượng ca */}
      <div className="bg-white rounded-[12px] border border-[#E4E4E7] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#F4F4F5] flex items-center justify-between">
          <h2 className="text-[15px] font-semibold text-[#18181B]">Sản lượng ca gần nhất</h2>
          <span className="font-mono-num text-[12px] text-[#71717A]">{outputs.length} bản ghi</span>
        </div>
        {outputs.length === 0 ? (
          <p className="p-5 text-[13px] text-[#71717A]">
            Chưa có bản ghi sản lượng cuối ca nào được Tổ trưởng chốt.
          </p>
        ) : (
          <ul className="divide-y divide-[#F4F4F5] text-[13px]">
            {outputs.map((o) => (
              <li key={o.id} className="px-5 py-3.5 flex items-center justify-between gap-3">
                <div>
                  <div className="font-medium text-[#18181B]">
                    <span className="font-mono-num text-[#1B365D]">{o.productionPlan?.orderItem?.product?.sku}</span>
                    {' · '}
                    {o.productionPlan?.shift?.name}
                  </div>
                  <div className="text-[12px] text-[#71717A] font-mono-num">
                    {o.productionPlan?.planDate ? String(o.productionPlan.planDate).slice(0, 10) : ''}
                  </div>
                </div>
                <span className="font-semibold font-mono-num text-[#1B365D]">{o.goodQty} SP</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Phiếu lương khoán */}
      <div className="bg-white rounded-[12px] border border-[#E4E4E7] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#F4F4F5] flex items-center justify-between">
          <h2 className="text-[15px] font-semibold text-[#18181B] flex items-center gap-2">
            <Wallet className="w-4 h-4 text-[#059669]" />
            Phiếu lương khoán theo kỳ
          </h2>
          <span className="font-mono-num text-[12px] text-[#71717A]">{payslips.length} kỳ</span>
        </div>
        {payslips.length === 0 ? (
          <p className="p-5 text-[13px] text-[#71717A]">
            Chưa có kỳ lương khoán nào được Giám đốc chốt.
          </p>
        ) : (
          <ul className="divide-y divide-[#F4F4F5] text-[13px]">
            {payslips.map((p) => (
              <li key={p.id} className="px-5 py-3.5 flex items-center justify-between gap-3">
                <span className="font-medium text-[#18181B] font-mono-num">
                  {p.payrollPeriod?.periodCode} ({p.product?.sku})
                </span>
                <span className="font-semibold font-mono-num text-[#059669]">
                  {Number(p.totalAmount).toLocaleString('vi-VN')} VNĐ
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
