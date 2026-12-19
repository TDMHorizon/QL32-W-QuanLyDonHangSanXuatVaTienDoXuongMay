import { Calendar, ClipboardList, LogOut, Package, UserCheck } from 'lucide-react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function DashboardLayout() {
  const { user, logout, hasRole } = useAuth();
  const { pathname } = useLocation();
  const isWorkerOnly = hasRole('WORKER') && !hasRole('ADMIN', 'DIRECTOR', 'PLANNER', 'LINE_LEADER');

  const navItems = isWorkerOnly
    ? [{ to: '/worker', label: 'Cá nhân Công nhân', icon: UserCheck }]
    : [
        { to: '/products', label: 'Mã hàng (SKU)', icon: Package },
        { to: '/orders', label: 'Đơn hàng', icon: ClipboardList },
        { to: '/plans', label: 'Kế hoạch chuyền', icon: Calendar },
        { to: '/worker', label: 'Cổng Công nhân', icon: UserCheck },
      ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Sidebar Desktop / Top Header Mobile (≥375px) */}
      <aside className="w-full md:w-64 bg-slate-900 text-white flex flex-col shrink-0">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-sm font-bold tracking-wide text-blue-400">QL32-W · TBK</div>
            <div className="text-xs text-slate-400 truncate max-w-[180px]">{user?.fullName}</div>
          </div>
          <span className="px-2 py-0.5 text-[11px] rounded bg-blue-600/30 text-blue-200 font-medium">
            {user?.roles.join(', ')}
          </span>
        </div>

        <nav className="flex md:flex-col overflow-x-auto md:overflow-visible p-2 gap-1 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.to || (pathname === '/' && item.to === '/orders');
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm whitespace-nowrap transition ${
                  active ? 'bg-blue-600 text-white font-medium' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-800">
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-red-600/80 text-xs font-medium text-slate-200 transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Đăng xuất</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-4 md:p-6 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
}
