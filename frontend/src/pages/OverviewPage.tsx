import { MessageSquare } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { apiRequest } from '../lib/api';

export default function OverviewPage() {
  const { openChat } = useOutletContext<{ openChat: () => void }>();
  const [orders, setOrders] = useState<any[]>([]);
  const [plans, setPlans] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    apiRequest<{ data: any[] }>('/orders').then((r) => setOrders(r.data)).catch(() => {});
    apiRequest<{ data: any[] }>('/plans').then((r) => setPlans(r.data)).catch(() => {});
    apiRequest<{ data: any[] }>('/products').then((r) => setProducts(r.data)).catch(() => {});
  }, []);

  const totalProduced = orders.reduce((s, o) => s + (o.totalProduced || 0), 0);
  const totalOrdered = orders.reduce((s, o) => s + (o.totalOrdered || 0), 0);
  const activeOrders = orders.filter((o) => o.status === 'IN_PRODUCTION' || o.status === 'NEW').length;

  return (
    <div className="space-y-6">
      {/* Topbar đúng chuẩn Figma 01-Desktop-Dashboard */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[21px] font-semibold text-[#18181B] tracking-tight">
          Tổng quan · <span className="font-mono-num">19/12/2026</span>
        </h1>
        <div className="flex items-center gap-2">
          <button
            onClick={openChat}
            className="px-3.5 py-2 rounded-[8px] bg-white border border-[#E4E4E7] hover:bg-[#FAFAFA] text-[13px] font-medium text-[#18181B]"
          >
            Hỏi trợ lý AI
          </button>
          <Link
            to="/orders"
            className="px-3.5 py-2 rounded-[8px] bg-[#1B365D] hover:bg-[#142947] text-[13px] font-medium text-white"
          >
            Quản lý đơn hàng
          </Link>
        </div>
      </div>

      {/* Dải 4 KPI chuẩn Figma */}
      <div className="bg-white rounded-[12px] border border-[#E4E4E7] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#F4F4F5]">
        <div className="p-5">
          <div className="text-[12px] text-[#71717A]">Sản lượng tích lũy</div>
          <div className="text-[24px] font-bold font-mono-num text-[#18181B] mt-1">
            {totalProduced.toLocaleString('vi-VN')} SP
          </div>
          <div className="text-[12px] text-[#059669] mt-0.5">
            / {totalOrdered.toLocaleString('vi-VN')} SP đặt
          </div>
        </div>
        <div className="p-5">
          <div className="text-[12px] text-[#71717A]">Danh mục mã hàng</div>
          <div className="text-[24px] font-bold font-mono-num text-[#18181B] mt-1">
            {products.length} SKU
          </div>
          <div className="text-[12px] text-[#71717A] mt-0.5">Chuẩn định mức VTI</div>
        </div>
        <div className="p-5">
          <div className="text-[12px] text-[#71717A]">Đơn đang chạy</div>
          <div className="text-[24px] font-bold font-mono-num text-[#18181B] mt-1">
            {activeOrders} đơn
          </div>
          <div className="text-[12px] text-[#71717A] mt-0.5">Dữ liệu thật từ PostgreSQL</div>
        </div>
        <div className="p-5">
          <div className="text-[12px] text-[#71717A]">Kế hoạch chuyền</div>
          <div className="text-[24px] font-bold font-mono-num text-[#1B365D] mt-1">
            {plans.length} ca
          </div>
          <div className="text-[12px] text-[#71717A] mt-0.5">Đã phân bổ theo ngày + ca</div>
        </div>
      </div>

      {/* 2 cột dưới giống Figma */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-[12px] border border-[#E4E4E7] p-5 space-y-5">
          <h2 className="text-[15px] font-semibold text-[#18181B]">Tiến độ đơn hàng & chuyền</h2>
          <div className="space-y-4">
            {orders.map((o) => (
              <div key={o.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-[13px]">
                  <div>
                    <span className="font-semibold text-[#18181B] mr-2 font-mono-num">{o.orderCode}</span>
                    <span className="text-[#71717A]">{o.customerName}</span>
                  </div>
                  <div className="font-mono-num text-[13px] font-medium text-[#18181B]">
                    {o.totalProduced} / {o.totalOrdered} SP · {o.progressPct}%
                  </div>
                </div>
                <div className="w-full h-2 rounded-full bg-[#F4F4F5] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      o.progressPct >= 80 ? 'bg-[#1B365D]' : 'bg-[#D97706]'
                    }`}
                    style={{ width: `${Math.min(100, o.progressPct)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[12px] border border-[#E4E4E7] p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <h2 className="text-[15px] font-semibold text-[#18181B]">Cần xử lý</h2>
            <div className="divide-y divide-[#F4F4F5] text-[13px]">
              <div className="py-2.5">
                <div className="font-medium text-[#18181B] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                  <span>Hệ thống E1–E3 đã kết nối DB thật</span>
                </div>
                <p className="text-[12px] text-[#71717A] mt-0.5">
                  Auth/RBAC 5 vai, Mã hàng, Đơn hàng biến động & Kế hoạch chuyền.
                </p>
              </div>
              <div className="py-2.5">
                <div className="font-medium text-[#B45309] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
                  <span>Sprint 5 sắp tới (21–25/12)</span>
                </div>
                <p className="text-[12px] text-[#71717A] mt-0.5">
                  Sản lượng giờ 2 tầng (khóa 409), 3 Cảnh báo tự động & Báo cáo NS VTI.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={openChat}
            className="w-full flex items-center gap-2 px-3.5 py-2.5 rounded-[8px] bg-[#F5F5F3] hover:bg-[#EFEFED] border border-[#E4E4E7] text-[13px] text-[#52525B] text-left transition"
          >
            <MessageSquare className="w-4 h-4 text-[#1B365D] shrink-0" />
            <span>Hỏi trợ lý AI về tiến độ, SOP...</span>
          </button>
        </div>
      </div>
    </div>
  );
}
