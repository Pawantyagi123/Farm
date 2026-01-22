import React, { useEffect, useMemo, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  FaCog,
  FaTimes,
  FaCity,
  FaUser,
  FaLock,
  FaUserCircle,
  FaUsers,
  FaBars,
} from "react-icons/fa";
import { GrUserAdmin } from "react-icons/gr";
import { PiProjectorScreenBold, PiSignOutBold } from "react-icons/pi";
import { MdGrass } from "react-icons/md";
import { FaEarthEurope } from "react-icons/fa6";
import { GiWorld } from "react-icons/gi";
import logo from "../../assets/images/croprazelogo.png";
import { useSelector } from "react-redux";
import "../../styles/toggle.css";
import LanguageSwitcher from "../Language";

const normalizePath = (p) => {
  if (!p) return "/";
  const withSlash = p.startsWith("/") ? p : `/${p}`;
  return withSlash.toLowerCase();
};

export default function AdminDashboard() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [show, setShow] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth || {});
  const userId = user?.user_id ? String(user.user_id) : "";

  // Correct admin detection
  const isAdmin = user?.is_superadmin === true;

  // Admin dashboard always uses /admin prefix
  const basePrefix = "/superadmin";

  // Admin-only navigation items (only these will be shown)
  const navigationItems = useMemo(
    () => [
      //   { name: "Overview", icon: FaEarthEurope, path: `${basePrefix}/dashboard` },
      { name: "Users", icon: FaUsers, path: `${basePrefix}/users` },
      { name: "Country", icon: GiWorld, path: `${basePrefix}/country` },
      { name: "States", icon: FaEarthEurope, path: `${basePrefix}/states` },
      { name: "City", icon: FaCity, path: `${basePrefix}/city` },
      { name: "Crop", icon: MdGrass, path: `${basePrefix}/crop` },
      { name: "Role", icon: FaUser, path: `${basePrefix}/role` },
      {
        name: "Role-Permission",
        icon: GrUserAdmin,
        path: `${basePrefix}/role-permission`,
      },
      // { name: "Permission", icon: FaLock, path: `${basePrefix}/permission` },
      {
        name: "Project",
        icon: PiProjectorScreenBold,
        path: `${basePrefix}/project-module`,
      },
    ],
    []
  );

  // If user is not admin, redirect to regular dashboard
  useEffect(() => {
    if (!isAdmin) {
      navigate("/dashboard", { replace: true });
    }
    // we only want to run this when isAdmin or userId changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin, userId]);

  // derive active module from current url
  const activeModule = useMemo(() => {
    const current = normalizePath(location.pathname);
    const found = navigationItems.find(
      (i) => normalizePath(i.path) === current
    );
    return found?.name ?? "";
  }, [location.pathname, navigationItems]);

  // In admin dashboard, show all admin navigation items
  const filteredNavigation = navigationItems;

  const handleNavigation = (path) => {
    setShow(false);
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const settingsPath = `${basePrefix}/settings`;
  const handleSetting = () => navigate(settingsPath);

  return (
    <div className="translate-wrapper">
       <div className="flex h-full fixed inset-0 bg-gradient-to-br from-green-50 to-green-100">
      {/* Sidebar */}
      <div
        className={`scroll-bar fixed top-0 left-0 h-full w-64 bg-gradient-to-b from-green-800 to-green-900 border-r border-green-700 shadow-xl z-40 transform transition-transform duration-300 lg:translate-x-0 ${
          show ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          onClick={() => setShow(false)}
          className="lg:hidden absolute top-2 right-2 text-green-200 hover:text-white transition-colors duration-200"
        >
          <FaTimes className="w-6 h-6" />
        </button>

        <nav className="px-4 mt-0">
          <div className="flex items-center justify-start w-100 pl-6">
            <img
              src={logo}
              alt="cropaze-logo"
              className="w-36 h-32 rounded-md"
            />
          </div>

          <ul className="space-y-1 ">
            {!filteredNavigation.length && (
              <li>
                <div className="p-3 text-green-100 opacity-80">
                  No sections available.
                </div>
              </li>
            )}

            {filteredNavigation.map(({ name, icon: Icon, path }, index) => {
              const isActive =
                normalizePath(location.pathname) === normalizePath(path);
              return (
                <li key={index}>
                  <button
                    onClick={() => handleNavigation(path)}
                    className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-all duration-300 group ${
                      isActive
                        ? "bg-white text-green-800 font-medium shadow-md transform scale-105"
                        : "text-green-100 hover:bg-green-700 hover:text-white hover:transform hover:scale-105 hover:shadow-md"
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 transition-transform duration-300 ${
                        isActive ? "" : "group-hover:rotate-12"
                      }`}
                    />
                    <span className="font-medium">{name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Overlay on mobile */}
      {show && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-30 lg:hidden"
          onClick={() => setShow(false)}
        />
      )}

      {/* Main */}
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
              <LanguageSwitcher/>
            </div>
          <div className="relative right-0">
            <button
              onClick={() => setIsProfileOpen((p) => !p)}
              className="text-gray-700 hover:text-green-600 transition-all duration-300 hover:scale-110"
            >
              <FaUserCircle className="h-8 w-8" />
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

                {/* Dashboard */}
                <Link
                  to="/dashboard"
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-green-50 transition"
                >
                  Dashboard
                </Link>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition"
                >
                  <PiSignOutBold className="h-5 w-5" />
                  Logout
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
