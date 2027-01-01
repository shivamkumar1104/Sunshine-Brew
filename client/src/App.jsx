import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import Loader from '@/components/common/Loader';
import ProtectedRoute from '@/components/guards/ProtectedRoute';
import AdminRoute from '@/components/guards/AdminRoute';
import MainLayout from '@/layouts/MainLayout';
import AuthLayout from '@/layouts/AuthLayout';
import AdminLayout from '@/layouts/AdminLayout';
import AdminAddItem from '@/pages/AdminAddItem';

// Shop & Public pages
const Home = lazy(() => import('@/pages/shop/Home'));
const Products = lazy(() => import('@/pages/shop/Products'));
const ProductDetail = lazy(() => import('@/pages/shop/ProductDetail'));
const Cart = lazy(() => import('@/pages/shop/Cart'));
const Checkout = lazy(() => import('@/pages/shop/Checkout'));
const OrderSuccess = lazy(() => import('@/pages/shop/OrderSuccess'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ReservationsPage = lazy(() => import('@/pages/ReservationsPage'));
const OrderingPage = lazy(() => import('@/pages/OrderingPage'));
const PrivacyPolicy = lazy(() => import('@/pages/legal/PrivacyPolicy'));
const TermsConditions = lazy(() => import('@/pages/legal/TermsConditions'));
const NotFound = lazy(() => import('@/pages/NotFound'));

// Auth pages
const Login = lazy(() => import('@/pages/auth/Login'));
const Register = lazy(() => import('@/pages/auth/Register'));
const ForgotPassword = lazy(() => import('@/pages/auth/ForgotPassword'));
const VerifyEmail = lazy(() => import('@/pages/auth/VerifyEmail'));

// Account pages
const Profile = lazy(() => import('@/pages/account/Profile'));
const AccountOrders = lazy(() => import('@/pages/account/Orders'));
const AccountOrderDetail = lazy(() => import('@/pages/account/OrderDetail'));
const Addresses = lazy(() => import('@/pages/account/Addresses'));

// Admin pages
const AdminDashboard = lazy(() => import('@/pages/admin/Dashboard'));
const AdminProducts = lazy(() => import('@/pages/admin/Products'));
const AdminProductForm = lazy(() => import('@/pages/admin/ProductForm'));
const AdminOrders = lazy(() => import('@/pages/admin/Orders'));
const AdminCustomers = lazy(() => import('@/pages/admin/Customers'));
const AdminCoupons = lazy(() => import('@/pages/admin/Coupons'));
const AdminSettings = lazy(() => import('@/pages/admin/Settings'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollToTop />
      <AuthProvider>
        <CartProvider>
          <Suspense fallback={<Loader fullScreen message="Loading Sunshine Brew..." />}>
            <Routes>
              {/* Public Storefront & Customer Account */}
              <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<ProductDetail />} />
                <Route path="/menu" element={<Products />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/ordering" element={<OrderingPage />} />
                <Route path="/order-success" element={<OrderSuccess />} />
                <Route path="/reservations" element={<ReservationsPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<TermsConditions />} />
                <Route path="/terms-and-conditions" element={<TermsConditions />} />

                {/* Protected Customer Account */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/account/profile" element={<Profile />} />
                  <Route path="/account/orders" element={<AccountOrders />} />
                  <Route path="/account/orders/:id" element={<AccountOrderDetail />} />
                  <Route path="/account/addresses" element={<Addresses />} />
                </Route>

                <Route path="*" element={<NotFound />} />
              </Route>

              {/* Auth Wrapper */}
              <Route element={<AuthLayout />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/verify-email" element={<VerifyEmail />} />
              </Route>

              {/* Direct Admin Add Item route */}
              <Route path="/admin/menu/new" element={<AdminAddItem />} />

              {/* Protected Admin Panel */}
              <Route element={<AdminRoute />}>
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="products" element={<AdminProducts />} />
                  <Route path="products/new" element={<AdminProductForm />} />
                  <Route path="products/:id/edit" element={<AdminProductForm />} />
                  <Route path="orders" element={<AdminOrders />} />
                  <Route path="customers" element={<AdminCustomers />} />
                  <Route path="coupons" element={<AdminCoupons />} />
                  <Route path="settings" element={<AdminSettings />} />
                </Route>
              </Route>
            </Routes>
          </Suspense>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
