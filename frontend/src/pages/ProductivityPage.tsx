import { TrendingUp } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { apiRequest } from '../lib/api';
import { INITIAL_PRODUCTIVITY, MockProductivityPoint } from '../lib/mockFallback';

export default function ProductivityPage() {
  const [points, setPoints] = useState<MockProductivityPoint[]>(INITIAL_PRODUCTIVITY);
  const [selectedLine, setSelectedLine] = useState<string>('ALL');
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    apiRequest<{ data: MockProductivityPoint[] }>('/reports/productivity?groupBy=day')
      .then((r) => {
        if (Array.isArray(r.data) && r.data.length > 0) setPoints(r.data);
      })
      .catch(() => setUsingFallback(true));
  }, []);

  const lineNames = useMemo(() => Array.from(new Set(points.map((p) => p.lineName))), [points]);

  const filtered = useMemo(
    () => points.filter((p) => selectedLine === 'ALL' || p.lineName === selectedLine),
    [points, selectedLine],
  );

  // Aggregate theo ngày (VTI: giờ công = giờ * số CN; NS = SL đạt / giờ công)
  const dailySummary = useMemo(() => {
    const map = new Map<string, { date: string; goodQty: number; laborHours: number; stdSum: number; count: number }>();
    filtered.forEach((p) => {
      const labor = p.hours * p.workers;
      const cur = map.get(p.date) || { date: p.date, goodQty: 0, laborHours: 0, stdSum: 0, count: 0 };
      cur.goodQty += p.goodQty;
      cur.laborHours += labor;
      cur.stdSum += p.stdProductivity;
      cur.count += 1;
      map.set(p.date, cur);
    });
    return Array.from(map.values()).map((d) => ({
      ...d,
      productivity: d.laborHours > 0 ? d.goodQty / d.laborHours : 0,
      std: d.count > 0 ? d.stdSum / d.count : 0,
    }));
  }, [filtered]);

  const totalGood = dailySummary.reduce((s, d) => s + d.goodQty, 0);
  const totalLaborHours = dailySummary.reduce((s, d) => s + d.laborHours, 0);
  const avgProd = totalLaborHours > 0 ? totalGood / totalLaborHours : 0;
  const maxProd = Math.max(...dailySummary.map((d) => Math.max(d.productivity, d.std)), 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[21px] font-semibold text-[#18181B] tracking-tight">
            Báo cáo năng suất (Chuẩn VTI)
          </h1>
          <p className="text-[13px] text-[#71717A] mt-0.5">
            Công thức: <span className="font-mono-num">Giờ công = Số giờ × Số CN</span> ·{' '}
            <span className="font-mono-num">Năng suất = SL đạt / Giờ công</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          {usingFallback && (
            <span className="px-2.5 py-1 rounded-[6px] bg-amber-50 border border-amber-200 text-[11px] font-medium text-[#B45309]">
              Dữ liệu mô phỏng (chờ BE 4.2.1)
            </span>
          )}
          <select
            value={selectedLine}
            onChange={(e) => setSelectedLine(e.target.value)}
            className="rounded-[8px] border border-[#E4E4E7] bg-white px-3 py-2 text-[13px]"
          >
            <option value="ALL">Tất cả chuyền</option>
            {lineNames.map((line) => (
              <option key={line} value={line}>
                {line}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Dải KPI */}
      <div className="bg-white rounded-[12px] border border-[#E4E4E7] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#F4F4F5]">
        <div className="p-5">
          <div className="text-[12px] text-[#71717A]">Tổng SL đạt chuẩn</div>
          <div className="text-[24px] font-bold font-mono-num text-[#18181B] mt-1">
            {totalGood.toLocaleString('vi-VN')} SP
          </div>
        </div>
        <div className="p-5">
          <div className="text-[12px] text-[#71717A]">Tổng giờ công thực tế</div>
          <div className="text-[24px] font-bold font-mono-num text-[#18181B] mt-1">
            {totalLaborHours.toLocaleString('vi-VN')} giờ công
          </div>
        </div>
        <div className="p-5">
          <div className="text-[12px] text-[#71717A]">Năng suất bình quân</div>
          <div className="text-[24px] font-bold font-mono-num text-[#1B365D] mt-1 flex items-center gap-2">
            {avgProd.toFixed(2)} SP/gc
            <TrendingUp className="w-5 h-5 text-[#059669]" />
          </div>
        </div>
      </div>

      {/* Biểu đồ cột SVG tối giản chuẩn Figma */}
      <div className="bg-white rounded-[12px] border border-[#E4E4E7] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[15px] font-semibold text-[#18181B]">
            Biểu đồ năng suất theo ngày ({selectedLine === 'ALL' ? 'Toàn xưởng' : selectedLine})
          </h2>
          <div className="flex items-center gap-4 text-[12px] text-[#52525B]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#1B365D]" /> Đạt định mức
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#D97706]" /> Thấp hơn định mức
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 pt-4 items-end h-56 border-b border-[#E4E4E7] pb-2">
          {dailySummary.map((d) => {
            const heightPct = Math.max(8, Math.round((d.productivity / maxProd) * 100));
            const meetsStd = d.productivity >= d.std;
            return (
              <div key={d.date} className="flex flex-col items-center justify-end h-full gap-1.5">
                <span className="font-mono-num text-[11px] font-semibold text-[#18181B]">
                  {d.productivity.toFixed(2)}
                </span>
                <div className="w-full max-w-[52px] h-full flex items-end bg-[#F4F4F5] rounded-t-[6px] overflow-hidden">
                  <div
                    className={`w-full rounded-t-[6px] transition-all ${meetsStd ? 'bg-[#1B365D]' : 'bg-[#D97706]'}`}
                    style={{ height: `${heightPct}%` }}
                  />
                </div>
                <span className="font-mono-num text-[11px] text-[#71717A]">{d.date}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bảng chi tiết */}
      <div className="bg-white rounded-[12px] border border-[#E4E4E7] overflow-x-auto">
        <table className="w-full text-[13px] min-w-[560px]">
          <thead className="bg-[#FAFAFA] border-b border-[#E4E4E7] text-[#52525B] text-[12px]">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Ngày</th>
              <th className="text-right px-4 py-3 font-medium">SL đạt (SP)</th>
              <th className="text-right px-4 py-3 font-medium">Giờ công</th>
              <th className="text-right px-4 py-3 font-medium">NS thực tế (SP/gc)</th>
              <th className="text-right px-4 py-3 font-medium">Định mức</th>
              <th className="text-left px-4 py-3 font-medium">Đánh giá</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F4F4F5] font-mono-num">
            {dailySummary.map((d) => {
              const ok = d.productivity >= d.std;
              return (
                <tr key={d.date}>
                  <td className="px-4 py-3 font-medium text-[#18181B]">{d.date}</td>
                  <td className="px-4 py-3 text-right">{d.goodQty.toLocaleString('vi-VN')}</td>
                  <td className="px-4 py-3 text-right">{d.laborHours.toLocaleString('vi-VN')}</td>
                  <td className="px-4 py-3 text-right font-semibold text-[#1B365D]">{d.productivity.toFixed(2)}</td>
                  <td className="px-4 py-3 text-right text-[#71717A]">{d.std.toFixed(2)}</td>
                  <td className="px-4 py-3 font-sans">
                    <span
                      className={`text-[12px] font-medium ${ok ? 'text-[#059669]' : 'text-[#B45309]'}`}
                    >
                      {ok ? 'Đạt chuẩn' : 'Cần cân chuyền'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
