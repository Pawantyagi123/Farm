// layouts
export { default as PublicLayout } from "./layouts/PublicLayout";
export { default as PrivateLayout } from "./layouts/PrivateLayout";

// pages
export { default as Terms } from "./pages/Terms/Terms";
export { default as Privacy } from "./pages/Privacy/Privacy";
export { default as AboutUs } from "./pages/AboutUs/AboutUs";
export { default as ContactPage } from "./pages/ContactPage/ContactPage";
export { Main } from "./pages/HomeMainPage";

// auth
export { default as CropazeSplitAuthForm } from "./components/auth/LoginAndSignupPage";
export { default as PassReset } from "./components/auth/PassReset";

// dashboard core
export { default as Dashboard } from "./components/dashboard/Dashboard";
export { default as AdminDashboard } from "./components/dashboard/AdminDashboard";
export { default as Overview } from "./components/dashboard/overview/Overview";

// dashboard modules
export { default as WorkforceDetail } from "./components/dashboard/workforce/WorkforceDetail";
export { default as CCTVDetail } from "./components/dashboard/cctv/CCTVDetail";
export { default as VendorsDetail } from "./components/dashboard/vendors/VendorsDetail";
export { default as WhatsAppDetail } from "./components/dashboard/whatsapp/WhatsAppDetail";
export { default as FinanceDetail } from "./components/dashboard/finance/FinanceDetail";
export { default as SettingsPage } from "./components/dashboard/settings/SettingsPage";
export { default as Plot } from "./components/dashboard/plot/Plot";
export { default as Inventory } from "./components/dashboard/inventory/Inventory";
export { default as Farm } from "./components/dashboard/farm/Farm";
export { default as AttendanceDetail } from "./components/dashboard/attendence/Attendence";
export { default as Task } from "./components/dashboard/tasks/Task";

// location & master data
export { default as State } from "./components/dashboard/state/State";
export { default as City } from "./components/dashboard/city/City";
export { default as Country } from "./components/dashboard/country/Country";
export { default as Crop } from "./components/dashboard/croptype/CropType";

// admin
export { default as Role } from "./components/dashboard/role/Role";
export { default as Permission } from "./components/dashboard/permission/Permission";
export { default as AdminPermission } from "./components/dashboard/adminPermission/AdminPermission";
export { default as Project } from "./components/dashboard/project/Project";
export { default as User } from "./components/dashboard/user/User";
