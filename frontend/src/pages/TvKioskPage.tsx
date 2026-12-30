import { AlertTriangle, RefreshCw, Tv } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { apiRequest } from '../lib/api';
import { INITIAL_ALERTS } from '../lib/mockFallback';

interface TvLine {
  code: string;
  name: string;
  lead: string;
  orderCode: string;
  sku: string;
  target: number;
  actual: number;
  workers: number;
  status: 'OK' | 'WARN' | 'LATE';
}

const FALLBACK_LINES: TvLine[] = [
  { code: 'CHUYEN-01', name: 'Chuyền 1', lead: 'Nguyễn Văn A', orderCode: 'DH-041', sku: 'SKU-PL01', target: 500, actual: 540, workers: 12, status: 'OK' },
  { code: 'CHUYEN-02', name: 'Chuyền 2', lead: 'Trần Thị B', orderCode: 'DH-042', sku: 'SKU-SM02', target: 450, actual: 390, workers: 10, status: 'WARN' },
  { code: 'CHUYEN-03', name: 'Chuyền 3', lead: 'Lê Văn C', orderCode: 'DH-044', sku: 'SKU-QK03', target: 550, actual: 550, workers: 14, status: 'OK' },
];

export default function TvKioskPage() {
  const [params] = useSearchParams();
  const kioskToken = params.get('token') || 'tv_kiosk_tbk_readonly';

  const [lines, setLines] = useState<TvLine[]>(FALLBACK_LINES);
  const [alerts, setAlerts] = useState(INITIAL_ALERTS.filter((a) => a.status !== 'RESOLVED'));
  const [countdown, setCountdown] = useState(30);
  const [clock, setClock] = useState(() => new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
  const [usingFallback, setUsingFallback] = useState(false);

  async function loadBoard() {
    try {
      const res = await apiRequest<{ data: { lines?: TvLine[]; alerts?: typeof alerts } }>(
        `/tv/board?token=${encodeURIComponent(kioskToken)}`,
      );
      if (res.data?.lines) setLines(res.data.lines);
      if (res.data?.alerts) setAlerts(res.data.alerts);
      setUsingFallback(false);
    } catch {
      setUsingFallback(true);
    }
    setCountdown(30);
  }

  useEffect(() => {
    loadBoard();
    const timer = setInterval(() => {
      setClock(new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setCountdown((prev) => {
        if (prev <= 1) {
          loadBoard();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kioskToken]);

  const totalTarget = lines.reduce((s, l) => s + l.target, 0);
  const totalActual = lines.reduce((s, l) => s + l.actual, 0);
  const overallPct = totalTarget > 0 ? Math.round((totalActual / totalTarget) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA] p-6 lg:p-10 flex flex-col gap-7">
      {/* Header TV 1920x1080 */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#27272A] pb-5">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center justify-center bg-[#1B365D] text-white font-mono-num font-bold text-[15px] px-3 py-2 rounded-[8px]">
            TBK
          </span>
          <div>
            <h1 className="text-[24px] lg:text-[32px] font-semibold tracking-tight flex items-center gap-3">
              <Tv className="w-7 h-7 text-[#60A5FA]" />
              Bảng tiến độ xưởng may · Kiosk Mode
            </h1>
            <p className="text-[13px] lg:text-[15px] text-[#A1A1AA] font-mono-num mt-0.5">
              Chế độ chỉ đọc (Kiosk Token) · Tự làm mới sau {countdown}s
              {usingFallback ? ' · Dữ liệu mô phỏng' : ''}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right font-mono-num">
            <div className="text-[26px] lg:text-[34px] font-bold leading-none">{clock}</div>
            <div className="text-[12px] text-[#A1A1AA] mt-1">30/12/2026 · Ca Chiều</div>
          </div>
          <button
            onClick={loadBoard}
            className="p-2.5 rounded-[8px] bg-[#141417] border border-[#27272A] hover:bg-[#1F1F23]"
            title="Làm mới ngay"
          >
            <RefreshCw className="w-5 h-5 text-[#A1A1AA]" />
          </button>
          <Link
            to="/dashboard"
            className="px-3.5 py-2 rounded-[8px] bg-[#141417] border border-[#27272A] hover:bg-[#1F1F23] text-[13px] text-[#E4E4E7]"
          >
            Thoát TV
          </Link>
        </div>
      </header>

      {/* Dải KPI lớn cho TV */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-[#141417] border border-[#27272A] rounded-[14px] p-6">
          <div className="text-[14px] text-[#A1A1AA]">Tổng sản lượng đạt / KH ngày</div>
          <div className="text-[34px] lg:text-[42px] font-bold font-mono-num mt-2">
            {totalActual.toLocaleString('vi-VN')}{' '}
            <span className="text-[22px] text-[#71717A]">/ {totalTarget.toLocaleString('vi-VN')} SP</span>
          </div>
        </div>
        <div className="bg-[#141417] border border-[#27272A] rounded-[14px] p-6">
          <div className="text-[14px] text-[#A1A1AA]">Tỷ lệ hoàn thành toàn xưởng</div>
          <div className={`text-[34px] lg:text-[42px] font-bold font-mono-num mt-2 ${overallPct >= 95 ? 'text-[#10B981]' : 'text-[#F59E0B]'}`}>
            {overallPct}%
          </div>
        </div>
        <div className="bg-[#141417] border border-[#27272A] rounded-[14px] p-6">
          <div className="text-[14px] text-[#A1A1AA]">Cảnh báo đang mở</div>
          <div className={`text-[34px] lg:text-[42px] font-bold font-mono-num mt-2 ${alerts.length > 0 ? 'text-[#EF4444]' : 'text-[#10B981]'}`}>
            {alerts.length} cảnh báo
          </div>
        </div>
      </section>

      {/* 3 thẻ chuyền lớn */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 flex-1">
        {lines.map((line) => {
          const pct = line.target > 0 ? Math.round((line.actual / line.target) * 100) : 0;
          const barColor = pct >= 95 ? 'bg-[#10B981]' : pct >= 80 ? 'bg-[#F59E0B]' : 'bg-[#EF4444]';
          const statusLabel = pct >= 95 ? 'Đạt tiến độ' : pct >= 80 ? 'Cần theo dõi' : 'Chậm SL';
          return (
            <div key={line.code} className="bg-[#141417] border border-[#27272A] rounded-[14px] p-6 flex flex-col justify-between gap-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[24px] font-semibold">{line.name}</div>
                  <div className="text-[14px] text-[#A1A1AA] mt-0.5">
                    {line.lead} · {line.workers} CN
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-[13px] font-medium ${pct >= 95 ? 'bg-emerald-500/15 text-[#34D399]' : 'bg-amber-500/15 text-[#FBBF24]'}`}>
                  {statusLabel}
                </span>
              </div>

              <div>
                <div className="flex items-baseline justify-between font-mono-num mb-2">
                  <span className="text-[15px] text-[#A1A1AA]">{line.orderCode} · {line.sku}</span>
                  <span className="text-[36px] font-bold">{pct}%</span>
                </div>
                <div className="w-full h-4 rounded-full bg-[#27272A] overflow-hidden">
                  <div className={`h-full rounded-full ${barColor}`} style={{ width: `${Math.min(100, pct)}%` }} />
                </div>
                <div className="flex justify-between font-mono-num text-[15px] text-[#D4D4D8] mt-2">
                  <span>Đạt: {line.actual} SP</span>
                  <span>KH: {line.target} SP</span>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Ticker cảnh báo dưới cùng */}
      <footer className="bg-[#141417] border border-[#27272A] rounded-[12px] px-5 py-4 flex flex-wrap items-center gap-4">
        <span className="inline-flex items-center gap-2 text-[#F87171] font-semibold text-[15px] shrink-0">
          <AlertTriangle className="w-5 h-5" />
          Cảnh báo nổi bật:
        </span>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-[#E4E4E7]">
          {alerts.length === 0 ? (
            <span className="text-[#34D399]">Không có cảnh báo đang mở.</span>
          ) : (
            alerts.map((a) => (
              <span key={a.id} className="font-mono-num">
                <strong className="text-[#FBBF24]">CB-{a.id}</strong>: {a.title}
              </span>
            ))
          )}
        </div>
      </footer>
    </div>
  );
}
