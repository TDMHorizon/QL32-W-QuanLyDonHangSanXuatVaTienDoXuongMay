import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DEMO_ACCOUNTS = [
  { label: 'Giám đốc', sub: 'giamdoc@tbk.vn', email: 'giamdoc@tbk.vn' },
  { label: 'Kế hoạch', sub: 'kehoach@tbk.vn', email: 'kehoach@tbk.vn' },
  { label: 'Tổ trưởng', sub: 'totruong1@tbk.vn', email: 'totruong1@tbk.vn' },
  { label: 'Công nhân', sub: 'cn02@tbk.vn', email: 'cn02@tbk.vn' },
  { label: 'Quản trị (Admin)', sub: 'admin@tbk.vn', email: 'admin@tbk.vn' },
];

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('giamdoc@tbk.vn');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Đăng nhập thất bại');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F5F3] p-6">
      <div className="w-full max-w-[420px] bg-white rounded-[14px] border border-[#E4E4E7] p-8 flex flex-col gap-5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center bg-[#1B365D] text-white font-mono-num font-bold text-[11px] px-2 py-1 rounded-[6px] tracking-wider">
            TBK
          </span>
          <span className="text-[15px] font-semibold text-[#18181B]">Xưởng May TBK</span>
        </div>

        <div>
          <h1 className="text-[20px] font-semibold text-[#18181B]">Đăng nhập hệ thống</h1>
          <p className="text-[13px] text-[#71717A] mt-1">
            Quản lý đơn hàng sản xuất, tiến độ chuyền & Trợ lý AI
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
          <div>
            <label className="block text-[12px] font-medium text-[#52525B] mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-[8px] border border-[#E4E4E7] px-3 py-2 text-[13px] focus:outline-none focus:border-[#1B365D]"
            />
          </div>
          <div>
            <label className="block text-[12px] font-medium text-[#52525B] mb-1">Mật khẩu</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-[8px] border border-[#E4E4E7] px-3 py-2 text-[13px] focus:outline-none focus:border-[#1B365D]"
            />
          </div>

          {error && (
            <div className="rounded-[8px] bg-red-50 border border-red-200 px-3 py-2 text-[12px] text-[#B91C1C]">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-[8px] bg-[#1B365D] hover:bg-[#142947] text-white font-medium py-2.5 text-[13px] transition disabled:opacity-50"
          >
            {submitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </button>
        </form>

        <div className="pt-4 border-t border-[#E4E4E7]">
          <p className="text-[11px] font-medium text-[#71717A] mb-2">
            Chọn nhanh vai trò demo (Mật khẩu: <span className="font-mono-num">123456</span>)
          </p>
          <div className="grid grid-cols-2 gap-2">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.email}
                type="button"
                onClick={() => {
                  setEmail(acc.email);
                  setPassword('123456');
                }}
                className={`text-left px-2.5 py-2 rounded-[8px] border transition ${
                  email === acc.email
                    ? 'border-[#1B365D] bg-[#EEF2F7]'
                    : 'border-[#E4E4E7] bg-white hover:border-[#1B365D]'
                }`}
              >
                <div className="text-[12px] font-semibold text-[#18181B]">{acc.label}</div>
                <div className="text-[11px] text-[#71717A] font-mono-num truncate">{acc.sub}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
