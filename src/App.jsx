// App.jsx
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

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
import PlotAssign from "./components/dashboard/plotAssign.jsx/PlotAssign";

export default function App() {
  return (
    <Router>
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

        {/* -------- DASHBOARD ROUTES -------- */}
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<Overview />} />
          <Route path="/dashboard" element={<Overview />} />
          <Route path="/dashboard/farm" element={<Farm />} />
          <Route path="/dashboard/inventory" element={<Inventory />} />
          <Route path="/dashboard/workforce" element={<WorkforceDetail />} />
          <Route path="/dashboard/attendance" element={<AttendanceDetail />} />
          <Route path="/dashboard/vendors" element={<VendorsDetail />} />
          <Route path="/dashboard/finance" element={<FinanceDetail />} />
          <Route path="/dashboard/plots" element={<Plot />} />
          <Route path="/dashboard/tasks" element={<Task />} />
          <Route path="/dashboard/assign-farm" element={<FarmAssign />} />
          <Route path="/dashboard/assign-plot" element={<PlotAssign />} />
          <Route path="/dashboard/settings" element={<SettingsPage />} />
        </Route>

        {/* -------- ADMIN ROUTES -------- */}
        <Route path="/superadmin" element={<AdminDashboard />}>
          <Route path="/superadmin" element={<User />} />
          <Route path="/superadmin/states" element={<State />} />
          <Route path="/superadmin/city" element={<City />} />
          <Route path="/superadmin/country" element={<Country />} />
          <Route path="/superadmin/crop" element={<Crop />} />
          <Route path="/superadmin/role" element={<Role />} />
          <Route path="/superadmin/project-module" element={<Project />} />
          <Route path="/superadmin/permission" element={<AdminPermission />} />
          <Route path="/superadmin/role-permission" element={<Permission />} />
        </Route>

      </Routes>
    </Router>
  );
}
