import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import DashboardLayout from './pages/DashboardLayout';
import LoginPage from './pages/LoginPage';
import OrdersPage from './pages/OrdersPage';
import PlansPage from './pages/PlansPage';
import ProductsPage from './pages/ProductsPage';
import WorkerProfilePage from './pages/WorkerProfilePage';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-8 text-center text-sm text-slate-500">Đang tải...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<OrdersPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="plans" element={<PlansPage />} />
          <Route path="worker" element={<WorkerProfilePage />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}
