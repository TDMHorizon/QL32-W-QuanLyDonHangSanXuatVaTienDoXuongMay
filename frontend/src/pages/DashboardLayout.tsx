import {
  Bell,
  Calendar,
  FileText,
  Layers,
  LayoutGrid,
  LogOut,
  MessageSquare,
  Send,
  Shield,
  Tag,
  TrendingUp,
  UserCheck,
  Wallet,
  X,
} from 'lucide-react';
import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../lib/api';

const ROLE_VI: Record<string, string> = {
  ADMIN: 'Quản trị',
  DIRECTOR: 'Giám đốc',
  PLANNER: 'Kế hoạch',
  LINE_LEADER: 'Tổ trưởng',
  WORKER: 'Công nhân',
};

export default function DashboardLayout() {
  const { user, logout, hasRole } = useAuth();
  const { pathname } = useLocation();
  const isWorkerOnly = hasRole('WORKER') && !hasRole('ADMIN', 'DIRECTOR', 'PLANNER', 'LINE_LEADER');

  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'ai'; text: string; meta?: string }>>([
    {
      role: 'ai',
      text: 'Xin chào! Tôi là Trợ lý AI Xưởng May TBK (CommandCode). Bạn có thể hỏi về tiến độ đơn hàng, năng suất VTI hoặc quy chế SOP nội bộ.',
    },
  ]);

  const navItems = isWorkerOnly
    ? [{ to: '/worker', label: 'Cá nhân Công nhân', icon: UserCheck }]
    : [
        { to: '/dashboard', label: 'Tổng quan', icon: LayoutGrid },
        { to: '/products', label: 'Mã hàng', icon: Tag },
        { to: '/orders', label: 'Đơn hàng', icon: FileText },
        { to: '/plans', label: 'Kế hoạch', icon: Calendar },
        { to: '/worker', label: 'Cá nhân CN', icon: UserCheck },
      ];

  const upcomingItems = [
    { label: 'Chuyền & Ca', icon: Layers },
    { label: 'Cảnh báo', icon: Bell },
    { label: 'Năng suất', icon: TrendingUp },
    { label: 'Lương khoán', icon: Wallet },
    { label: 'Quản trị', icon: Shield },
  ];

  async function sendChat(e?: React.FormEvent) {
    if (e) e.preventDefault();
    const msg = chatInput.trim();
    if (!msg || chatLoading) return;
    setMessages((prev) => [...prev, { role: 'user', text: msg }]);
    setChatInput('');
    setChatLoading(true);
    try {
      const res = await apiRequest<{
        data: { reply: string; latencyMs: number; isFallback: boolean };
      }>('/chat', {
        method: 'POST',
        body: JSON.stringify({ message: msg }),
      });
      setMessages((prev) => [
        ...prev,
        {
          role: 'ai',
          text: res.data.reply,
          meta: `${res.data.latencyMs}ms · ${res.data.isFallback ? 'Fallback' : 'CommandCode API'}`,
        },
      ]);
    } catch (err: any) {
      setMessages((prev) => [...prev, { role: 'ai', text: `Lỗi kết nối Chatbot: ${err.message}` }]);
    } finally {
      setChatLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#F5F5F3] text-[#18181B]">
      {/* Sidebar sáng đúng chuẩn Figma Bảo (#FAFAFA + hairline #E4E4E7) */}
      <aside className="w-full md:w-[236px] shrink-0 bg-[#FAFAFA] border-b md:border-b-0 md:border-r border-[#E4E4E7] px-3.5 py-5 flex flex-col gap-5 md:sticky md:top-0 md:h-screen">
        <div className="flex items-center justify-between px-1.5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center bg-[#1B365D] text-white font-mono-num font-bold text-[11px] px-2 py-1 rounded-[6px] tracking-wider">
              TBK
            </span>
            <h1 className="text-[14px] font-semibold text-[#18181B]">Xưởng May TBK</h1>
          </div>
          <button
            onClick={() => setChatOpen(true)}
            className="md:hidden px-2.5 py-1 rounded-[8px] border border-[#E4E4E7] bg-white text-[12px] font-medium text-[#18181B]"
          >
            Trợ lý AI
          </button>
        </div>

        <nav className="flex md:flex-col overflow-x-auto md:overflow-y-auto gap-0.5 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.to || (pathname === '/' && item.to === '/dashboard');
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-2.5 px-2.5 py-2 rounded-[8px] text-[13px] whitespace-nowrap transition ${
                  active
                    ? 'bg-[#EAEAE7] text-[#18181B] font-medium'
                    : 'text-[#52525B] hover:bg-[#EFEFED] hover:text-[#18181B]'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#1B365D]' : 'text-[#71717A]'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          {!isWorkerOnly && (
            <div className="hidden md:flex flex-col gap-0.5 pt-2 mt-2 border-t border-[#E4E4E7]">
              <span className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                Sprint 5–6 (Đang mở)
              </span>
              {upcomingItems.map((u) => {
                const Icon = u.icon;
                return (
                  <div
                    key={u.label}
                    className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-[8px] text-[13px] text-[#A1A1AA] cursor-not-allowed"
                    title="Đang triển khai ở Sprint 5–6"
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{u.label}</span>
                  </div>
                );
              })}
            </div>
          )}
        </nav>

        <div className="hidden md:flex flex-col gap-2 pt-3.5 border-t border-[#E4E4E7]">
          <div className="flex items-center gap-1.5 text-[11px] text-[#52525B] font-mono-num">
            <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
            <span>Ca Sáng · 07:30–11:30</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[12px] font-semibold text-[#18181B]">
                {user?.roles.map((r) => ROLE_VI[r] || r).join(', ')}
              </div>
              <div className="text-[11px] text-[#71717A] truncate max-w-[150px]">{user?.fullName}</div>
            </div>
            <button
              onClick={logout}
              title="Đăng xuất"
              className="p-1.5 rounded-[6px] text-[#71717A] hover:bg-[#EFEFED] hover:text-[#DC2626]"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 min-w-0 px-4 md:px-9 py-6 md:py-7 max-w-[1360px] mx-auto w-full">
        <Outlet context={{ openChat: () => setChatOpen(true) }} />
      </main>

      {/* Drawer Chatbot AI (CommandCode API thật) */}
      {chatOpen && (
        <div className="fixed inset-0 bg-black/25 z-50 flex justify-end">
          <div className="w-full max-w-md bg-white h-full border-l border-[#E4E4E7] flex flex-col">
            <div className="px-5 py-4 border-b border-[#E4E4E7] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#1B365D]" />
                <span className="font-semibold text-[14px]">Trợ lý AI Xưởng May TBK</span>
              </div>
              <button onClick={() => setChatOpen(false)} className="p-1 rounded hover:bg-[#F5F5F3]">
                <X className="w-4 h-4 text-[#52525B]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F5F5F3]">
              {messages.map((m, i) => (
                <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-[10px] px-3.5 py-2.5 text-[13px] whitespace-pre-wrap ${
                      m.role === 'user'
                        ? 'bg-[#1B365D] text-white'
                        : 'bg-white border border-[#E4E4E7] text-[#18181B]'
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.meta && <span className="text-[10px] text-[#71717A] font-mono-num mt-1">{m.meta}</span>}
                </div>
              ))}
              {chatLoading && (
                <div className="text-[12px] text-[#71717A] italic">Đang gọi CommandCode AI...</div>
              )}
            </div>

            <form onSubmit={sendChat} className="p-3 border-t border-[#E4E4E7] bg-white flex gap-2">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Hỏi trợ lý AI về tiến độ, SOP..."
                className="flex-1 rounded-[8px] border border-[#E4E4E7] px-3 py-2 text-[13px] focus:outline-none focus:border-[#1B365D]"
              />
              <button
                type="submit"
                disabled={chatLoading}
                className="px-3.5 py-2 rounded-[8px] bg-[#1B365D] hover:bg-[#142947] text-white disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
