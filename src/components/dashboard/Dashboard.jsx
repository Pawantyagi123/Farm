import React, { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  FaCog,
  FaBars,
  FaTimes,
  FaChartArea,
  FaUserCircle,
  FaBox,
  FaUsers,
  FaShoppingBag,
  FaWallet,
} from "react-icons/fa";
import { PiFarm, PiSignOutBold } from "react-icons/pi";
import { MdCoPresent } from "react-icons/md";
import { VscGraph } from "react-icons/vsc";
import { BiTask } from "react-icons/bi";
import logo from "../../assets/images/croprazelogo.png";
import "../../styles/toggle.css";
import LanguageSwitcher from "../Language";

const normalizePath = (p) => {
  if (!p) return "/";
  return p.startsWith("/") ? p.toLowerCase() : `/${p.toLowerCase()}`;
};

export default function Dashboard() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [show, setShow] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  /* ---------------- SIDEBAR ITEMS (NO PERMISSIONS) ---------------- */
  const navigationItems = [
    { name: "Overview", icon: VscGraph, path: "/dashboard" },
    { name: "Farm", icon: PiFarm, path: "/dashboard/farm" },
    { name: "Plots", icon: FaChartArea, path: "/dashboard/plots" },
    { name: "Inventory", icon: FaBox, path: "/dashboard/inventory" },
    { name: "Workforce", icon: FaUsers, path: "/dashboard/workforce" },
    { name: "Attendance", icon: MdCoPresent, path: "/dashboard/attendance" },
    { name: "Vendors", icon: FaShoppingBag, path: "/dashboard/vendors" },
    { name: "Tasks", icon: BiTask, path: "/dashboard/tasks" },
    { name: "Finance", icon: FaWallet, path: "/dashboard/finance" },
    { name: "Farm-Assign", icon: PiFarm, path: "/dashboard/assign-farm" },
    { name: "Plot-Assign", icon: FaChartArea, path: "/dashboard/assign-plot" },
  ];

  const handleNavigation = (path) => {
    setShow(false);
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const settingsPath = "/settings";

  return (
    <div className="translate-wrapper">
      <div className="flex h-full fixed inset-0 bg-gradient-to-br from-green-50 to-green-100">
        {/* ---------------- SIDEBAR ---------------- */}
        <div
          className={`scroll-bar fixed top-0 left-0 h-full overflow-y-auto w-64 bg-gradient-to-b from-green-800 to-green-900 border-r border-green-700 shadow-xl z-40 transform transition-transform duration-300 lg:translate-x-0 ${
            show ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <button
            onClick={() => setShow(false)}
            className="lg:hidden absolute top-2 right-2 text-green-200 hover:text-white"
          >
            <FaTimes className="w-6 h-6" />
          </button>

          <nav className="px-4">
            <div className="flex justify-start pl-6">
              <img src={logo} alt="cropaze-logo" className="w-36 h-32" />
            </div>

            <ul className="space-y-1">
              {navigationItems.map(({ name, icon: Icon, path }, index) => {
                const isActive =
                  normalizePath(location.pathname) === normalizePath(path);

                return (
                  <li key={index}>
                    <button
                      onClick={() => handleNavigation(path)}
                      className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-all duration-300 ${
                        isActive
                          ? "bg-white text-green-800 font-medium shadow-md scale-105"
                          : "text-green-100 hover:bg-green-700 hover:text-white hover:scale-105"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* ---------------- SETTINGS ---------------- */}
            <p className="text-xs font-semibold text-green-200 uppercase mt-4 mb-2">
              Account
            </p>
            <button
              onClick={() => navigate(settingsPath)}
              className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-all ${
                normalizePath(location.pathname) === settingsPath
                  ? "bg-white text-green-800 shadow-md scale-105"
                  : "text-green-100 hover:bg-green-700 hover:text-white"
              }`}
            >
              <FaCog className="h-5 w-5" />
              <span>Settings</span>
            </button>
          </nav>
        </div>

        {/* ---------------- OVERLAY ---------------- */}
        {show && (
          <div
            className="fixed inset-0 bg-black bg-opacity-30 z-30 lg:hidden"
            onClick={() => setShow(false)}
          />
        )}

        {/* ---------------- MAIN ---------------- */}
       <div className="flex-1 flex flex-col overflow-hidden lg:ml-64">
          <header className="bg-gradient-to-r from-green-50 to-green-100 backdrop-blur-sm shadow-lg border-b border-green-200 h-16 flex items-center justify-between px-6">
            <div className="flex items-center flex-1">
              <button
                className="lg:hidden mr-4 text-green-700 hover:text-green-800 transition-colors duration-200"
                onClick={() => setShow(true)}
              >
                <FaBars className="h-6 w-6" />
              </button>
            </div>
            <div className="mr-3">
              
              <LanguageSwitcher />
            </div>
            <div className="relative right-0">
              
              <button
                onClick={() => setIsProfileOpen((p) => !p)}
                className="text-gray-700 hover:text-green-600 transition-all duration-300 hover:scale-110"
              >
                
                <FaUserCircle className="h-9 w-9" />
              </button>
              {isProfileOpen && (
                <div className="absolute top-10 right-0 w-48 bg-white rounded-lg shadow-lg border border-green-100 z-50 overflow-hidden">
                  
                  {/* Home */}
                  <button
                    onClick={() => navigate("/")}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-green-50 flex items-center gap-2 transition"
                  >
                    
                    Home
                  </button>
                  {/* Admin dashboard link visible only to admins */}
                  
                    <Link
                      to="/superadmin"
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-green-50 transition"
                    >
                      
                      Admin-Dashboard
                    </Link>
                
                  {/* Logout */}
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition"
                  >
                    
                    <PiSignOutBold className="h-5 w-5" /> Logout
                  </button>
                </div>
              )}
            </div>
          </header>
          <main className="flex-1 overflow-y-auto">
            
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
