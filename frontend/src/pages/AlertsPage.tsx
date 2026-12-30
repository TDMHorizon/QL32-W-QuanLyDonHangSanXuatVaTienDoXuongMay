import { Bell, CheckCircle2, Clock, MessageSquare } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { apiRequest } from '../lib/api';
import { INITIAL_ALERTS, MockAlert } from '../lib/mockFallback';

const TYPE_LABEL: Record<MockAlert['type'], string> = {
  OVERDUE: 'Quá hạn giao',
  BEHIND_PLAN: 'Hụt KH ngày',
  LATE_INPUT: 'Chậm nhập SL giờ',
};

const STATUS_STYLE: Record<MockAlert['status'], { label: string; cls: string }> = {
  OPEN: { label: 'Mở', cls: 'bg-red-50 text-[#DC2626] border-red-200' },
  IN_PROGRESS: { label: 'Đang xử lý', cls: 'bg-amber-50 text-[#B45309] border-amber-200' },
  RESOLVED: { label: 'Đã xử lý', cls: 'bg-emerald-50 text-[#059669] border-emerald-200' },
};

export default function AlertsPage() {
  const { openChat } = useOutletContext<{ openChat: () => void }>();
  const [alerts, setAlerts] = useState<MockAlert[]>(INITIAL_ALERTS);
  const [filterType, setFilterType] = useState<'ALL' | MockAlert['type']>('ALL');
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    apiRequest<{ data: MockAlert[] }>('/alerts')
      .then((r) => {
        if (Array.isArray(r.data)) setAlerts(r.data);
      })
      .catch(() => setUsingFallback(true));
  }, []);

  const filtered = alerts.filter((a) => filterType === 'ALL' || a.type === filterType);
  const openCount = alerts.filter((a) => a.status === 'OPEN').length;
  const inProgressCount = alerts.filter((a) => a.status === 'IN_PROGRESS').length;
  const resolvedCount = alerts.filter((a) => a.status === 'RESOLVED').length;

  async function updateStatus(id: number, status: MockAlert['status']) {
    try {
      await apiRequest(`/alerts/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
    } catch {
      setUsingFallback(true);
    }
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status, note: status === 'RESOLVED' ? 'Đã xử lý từ Trung tâm cảnh báo' : a.note } : a)),
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[21px] font-semibold text-[#18181B] tracking-tight">Trung tâm cảnh báo sản xuất</h1>
          <p className="text-[13px] text-[#71717A] mt-0.5">
            Theo dõi 3 loại cảnh báo tự động: Quá hạn giao, Hụt KH ngày, Chậm nhập SL giờ.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {usingFallback && (
            <span className="px-2.5 py-1 rounded-[6px] bg-amber-50 border border-amber-200 text-[11px] font-medium text-[#B45309]">
              Dữ liệu mô phỏng (chờ BE 4.2.1)
            </span>
          )}
          <button
            onClick={openChat}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#1B365D] hover:bg-[#142947] text-white text-[13px] font-medium"
          >
            <MessageSquare className="w-4 h-4" />
            Xử lý qua Trợ lý AI
          </button>
        </div>
      </div>

      {/* KPI tổng quan cảnh báo */}
      <div className="bg-white rounded-[12px] border border-[#E4E4E7] grid grid-cols-3 divide-x divide-[#F4F4F5]">
        <div className="p-4 sm:p-5">
          <div className="text-[12px] text-[#71717A]">Đang mở</div>
          <div className="text-[24px] font-bold font-mono-num text-[#DC2626] mt-1">{openCount}</div>
        </div>
        <div className="p-4 sm:p-5">
          <div className="text-[12px] text-[#71717A]">Đang xử lý</div>
          <div className="text-[24px] font-bold font-mono-num text-[#B45309] mt-1">{inProgressCount}</div>
        </div>
        <div className="p-4 sm:p-5">
          <div className="text-[12px] text-[#71717A]">Đã xử lý</div>
          <div className="text-[24px] font-bold font-mono-num text-[#059669] mt-1">{resolvedCount}</div>
        </div>
      </div>

      {/* Bộ lọc */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['ALL', 'Tất cả'],
            ['OVERDUE', 'Quá hạn giao'],
            ['BEHIND_PLAN', 'Hụt KH ngày'],
            ['LATE_INPUT', 'Chậm nhập SL giờ'],
          ] as const
        ).map(([val, label]) => (
          <button
            key={val}
            onClick={() => setFilterType(val)}
            className={`px-3 py-1.5 rounded-[8px] text-[12px] font-medium border transition ${
              filterType === val
                ? 'bg-[#1B365D] text-white border-[#1B365D]'
                : 'bg-white text-[#52525B] border-[#E4E4E7] hover:bg-[#FAFAFA]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Danh sách cảnh báo */}
      <div className="bg-white rounded-[12px] border border-[#E4E4E7] divide-y divide-[#F4F4F5]">
        {filtered.map((a) => {
          const st = STATUS_STYLE[a.status];
          return (
            <div key={a.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Bell
                    className={`w-4 h-4 ${
                      a.severity === 'HIGH'
                        ? 'text-[#DC2626]'
                        : a.severity === 'MEDIUM'
                          ? 'text-[#D97706]'
                          : 'text-[#059669]'
                    }`}
                  />
                  <span className="font-mono-num text-[11px] font-semibold text-[#1B365D]">CB-{a.id}</span>
                  <span className="px-2 py-0.5 rounded bg-[#F4F4F5] text-[11px] font-medium text-[#52525B]">
                    {TYPE_LABEL[a.type]}
                  </span>
                  <span className={`px-2 py-0.5 rounded border text-[11px] font-medium ${st.cls}`}>
                    {st.label}
                  </span>
                </div>
                <div className="text-[14px] font-semibold text-[#18181B]">{a.title}</div>
                <p className="text-[13px] text-[#52525B]">{a.description}</p>
                <div className="flex items-center gap-3 text-[11px] text-[#71717A] font-mono-num">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {a.createdAt}
                  </span>
                  <span>Đối tượng: {a.target}</span>
                  {a.note && <span className="font-sans text-[#52525B]">· Ghi chú: {a.note}</span>}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {a.status === 'OPEN' && (
                  <button
                    onClick={() => updateStatus(a.id, 'IN_PROGRESS')}
                    className="px-3 py-1.5 rounded-[7px] border border-[#E4E4E7] hover:bg-[#FAFAFA] text-[12px] font-medium text-[#18181B]"
                  >
                    Nhận xử lý
                  </button>
                )}
                {a.status !== 'RESOLVED' && (
                  <button
                    onClick={() => updateStatus(a.id, 'RESOLVED')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[7px] bg-[#059669] hover:bg-[#047857] text-white text-[12px] font-medium"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Hoàn tất
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
