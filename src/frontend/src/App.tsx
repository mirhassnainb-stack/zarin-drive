import { Skeleton } from "@/components/ui/skeleton";
import { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import { Layout } from "./components/layout/Layout";
import { useAppStore } from "./stores/appStore";

// Lazy load pages for code-splitting
const LandingPage = lazy(() => import("./pages/LandingPage"));
const CustomerLogin = lazy(() => import("./pages/customer/CustomerLogin"));
const CustomerHome = lazy(() => import("./pages/customer/CustomerHome"));
const CustomerRideFlow = lazy(
  () => import("./pages/customer/CustomerRideFlow"),
);
const CustomerProfile = lazy(() => import("./pages/customer/CustomerProfile"));
const CustomerRideHistory = lazy(
  () => import("./pages/customer/CustomerRideHistory"),
);
const CustomerNotifications = lazy(
  () => import("./pages/customer/CustomerNotifications"),
);
const DriverLogin = lazy(() => import("./pages/driver/DriverLogin"));
const DriverHome = lazy(() => import("./pages/driver/DriverHome"));
const DriverEarnings = lazy(() => import("./pages/driver/DriverEarnings"));
const DriverProfile = lazy(() => import("./pages/driver/DriverProfile"));
const DriverRideFlow = lazy(() => import("./pages/driver/DriverRideFlow"));

function PageLoader() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="space-y-4 w-64">
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
}

function CustomerGuard({ children }: { children: React.ReactNode }) {
  const customer = useAppStore((s) => s.currentCustomer);
  return customer ? <>{children}</> : <Navigate to="/customer/login" replace />;
}

function DriverGuard({ children }: { children: React.ReactNode }) {
  const driver = useAppStore((s) => s.currentDriver);
  return driver ? <>{children}</> : <Navigate to="/driver/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Landing */}
            <Route path="/" element={<LandingPage />} />

            {/* Customer App */}
            <Route path="/customer/login" element={<CustomerLogin />} />
            <Route
              path="/customer/home"
              element={
                <CustomerGuard>
                  <CustomerHome />
                </CustomerGuard>
              }
            />
            <Route
              path="/customer/ride"
              element={
                <CustomerGuard>
                  <CustomerRideFlow />
                </CustomerGuard>
              }
            />
            <Route
              path="/customer/profile"
              element={
                <CustomerGuard>
                  <CustomerProfile />
                </CustomerGuard>
              }
            />
            <Route
              path="/customer/history"
              element={
                <CustomerGuard>
                  <CustomerRideHistory />
                </CustomerGuard>
              }
            />
            <Route
              path="/customer/notifications"
              element={
                <CustomerGuard>
                  <CustomerNotifications />
                </CustomerGuard>
              }
            />

            {/* Driver App */}
            <Route path="/driver/login" element={<DriverLogin />} />
            <Route
              path="/driver/home"
              element={
                <DriverGuard>
                  <DriverHome />
                </DriverGuard>
              }
            />
            <Route
              path="/driver/earnings"
              element={
                <DriverGuard>
                  <DriverEarnings />
                </DriverGuard>
              }
            />
            <Route
              path="/driver/profile"
              element={
                <DriverGuard>
                  <DriverProfile />
                </DriverGuard>
              }
            />

            <Route
              path="/driver/ride"
              element={
                <DriverGuard>
                  <DriverRideFlow />
                </DriverGuard>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
        <Toaster richColors position="top-center" />
      </Layout>
    </BrowserRouter>
  );
}
