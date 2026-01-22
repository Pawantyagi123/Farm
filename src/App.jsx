// App.jsx
import React, { useMemo } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Link,
} from "react-router-dom";
import { useSelector } from "react-redux";

import {
  AboutUs,
  AdminDashboard,
  AdminPermission,
  AttendanceDetail,
  City,
  ContactPage,
  Country,
  Crop,
  CropazeSplitAuthForm,
  Dashboard,
  Farm,
  FinanceDetail,
  Inventory,
  Main,
  Overview,
  PassReset,
  Permission,
  Plot,
  Privacy,
  Project,
  PublicLayout,
  Role,
  SettingsPage,
  State,
  Task,
  Terms,
  User,
  VendorsDetail,
  WorkforceDetail,
} from "./fileindex";
import FarmAssign from "./components/dashboard/farmAssign/FarmAssign";
import plotAssign from "./components/dashboard/plotAssign.jsx/PlotAssign";

/* ---------------- Private Route ---------------- */
const PrivateRoute = ({ children }) => {
  const isToken = Boolean(localStorage.getItem("token"));
  return isToken ? children : <Navigate to="/" replace />;
};

/* ---------------- Unauthorized ---------------- */
const Unauthorized = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="p-6 rounded-xl border bg-white shadow-sm text-center">
      <h1 className="text-xl font-semibold mb-2">Unauthorized</h1>
      <p className="text-gray-600">You don’t have access to this page.</p>
      <Link
        to="/settings"
        className="pt-4 block text-blue-500 font-semibold hover:underline"
      >
        Go to Settings
      </Link>
    </div>
  </div>
);

export default function App() {
  const { user } = useSelector((state) => state.auth || {});
  const isSuperAdmin = user?.is_superadmin === true;

  /* ---------------- PERMISSION SLUGS ---------------- */
  const permissionSlugs = useMemo(() => {
    return (user?.permissions || []).map((p) => p.slug);
  }, [user]);

  /* ---------------- USER ROUTES ---------------- */
  const userRoutes = [
    { path: "/dashboard", component: Overview, permission: "overview" },
    { path: "/farm", component: Farm, permission: "farms" },
    { path: "/inventory", component: Inventory, permission: "inventory" },
    { path: "/workforce", component: WorkforceDetail, permission: "workforce" },
    { path: "/attendance", component: AttendanceDetail, permission: "attendance" },
    { path: "/vendors", component: VendorsDetail, permission: "vendors" },
    { path: "/finance", component: FinanceDetail, permission: "finance" },
    { path: "/plots", component: Plot, permission: "plot" },
    { path: "/tasks", component: Task, permission: "tasks" },
     {path: "/assign-farm", component: FarmAssign, permission: "farm-assign"},
     {path: "/assign-plot", component: plotAssign, permission: "plot-assign"},
    // accessible to all logged-in users
    { path: "/settings", component: SettingsPage },
  ];

  /* ---------------- FIRST ALLOWED ROUTE ---------------- */
  const firstAllowedRoute = useMemo(() => {
    if (isSuperAdmin) return "/dashboard";

    const allowed = userRoutes.find(
      (route) =>
        !route.permission || permissionSlugs.includes(route.permission)
    );

    return allowed?.path || "/settings";
  }, [permissionSlugs, isSuperAdmin]);

  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <Routes>
        {/* -------- PUBLIC ROUTES -------- */}
        <Route element={<PublicLayout />}>
          <Route index element={<Main />} />
          <Route path="/login" element={<CropazeSplitAuthForm />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/resetpassword" element={<PassReset />} />
        </Route>

        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* -------- USER DASHBOARD -------- */}
        <Route
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        >
          {/* Auto redirect */}
          <Route index element={<Navigate to={firstAllowedRoute} replace />} />

          {userRoutes.map(({ path, component: Component, permission }) => (
            <Route
              key={path}
              path={path}
              element={
                isSuperAdmin ||
                !permission ||
                permissionSlugs.includes(permission) ? (
                  <Component />
                ) : (
                  <Navigate to="/unauthorized" replace />
                )
              }
            />
          ))}
        </Route>

       {/* SUPERADMIN ROUTES */}
{isSuperAdmin && (
  <Route
    element={
      <PrivateRoute>
        <AdminDashboard />
      </PrivateRoute>
    }
  >
    {/* Admin dashboard entry */}
    <Route
      path="/admin/dashboard"
      element={<Navigate to="/superadmin/users" replace />}
    />

    {/* Default admin landing */}
    <Route
      index
      element={<Navigate to="/superadmin/users" replace />}
    />

    <Route path="/superadmin/users" element={<User />} />
    <Route path="/superadmin/states" element={<State />} />
    <Route path="/superadmin/city" element={<City />} />
    <Route path="/superadmin/country" element={<Country />} />
    <Route path="/superadmin/crop" element={<Crop />} />
    <Route path="/superadmin/role" element={<Role />} />
    <Route path="/superadmin/project-module" element={<Project />} />
    <Route path="/superadmin/permission" element={<AdminPermission />} />
    <Route path="/superadmin/role-permission" element={<Permission />} />
  </Route>
)}


        {/* -------- FALLBACK -------- */}
        <Route
          path="*"
          element={
            <Navigate
              to={isSuperAdmin ? "/dashboard" : firstAllowedRoute}
              replace
            />
          }
        />
      </Routes>
    </Router>
  );
}
