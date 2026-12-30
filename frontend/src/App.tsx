import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import AlertsPage from './pages/AlertsPage';
import DashboardLayout from './pages/DashboardLayout';
import HourlyOutputPage from './pages/HourlyOutputPage';
import LoginPage from './pages/LoginPage';
import OrdersPage from './pages/OrdersPage';
import OverviewPage from './pages/OverviewPage';
import PayrollPage from './pages/PayrollPage';
import PlansPage from './pages/PlansPage';
import ProductivityPage from './pages/ProductivityPage';
import ProductsPage from './pages/ProductsPage';
import TvKioskPage from './pages/TvKioskPage';
import WorkerProfilePage from './pages/WorkerProfilePage';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-8 text-center text-sm text-[#71717A]">Đang tải...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/tv/board" element={<TvKioskPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<OverviewPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="plans" element={<PlansPage />} />
          <Route path="m/hourly" element={<HourlyOutputPage />} />
          <Route path="alerts" element={<AlertsPage />} />
          <Route path="productivity" element={<ProductivityPage />} />
          <Route path="payroll" element={<PayrollPage />} />
          <Route path="worker" element={<WorkerProfilePage />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}
