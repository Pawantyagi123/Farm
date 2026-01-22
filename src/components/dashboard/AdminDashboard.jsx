import React, { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  FaTimes,
  FaCity,
  FaUser,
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
import "../../styles/toggle.css";
import LanguageSwitcher from "../Language";

const normalizePath = (p) => {
  if (!p) return "/";
  return p.startsWith("/") ? p.toLowerCase() : `/${p.toLowerCase()}`;
};

export default function AdminDashboard() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [show, setShow] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const basePrefix = "/superadmin";

  /* -------- STATIC ADMIN NAVIGATION -------- */
  const navigationItems = [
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
    {
      name: "Project",
      icon: PiProjectorScreenBold,
      path: `${basePrefix}/project-module`,
    },
  ];

  const handleNavigation = (path) => {
    setShow(false);
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="translate-wrapper">
      <div className="flex h-full fixed inset-0 bg-gradient-to-br from-green-50 to-green-100">
        {/* -------- SIDEBAR -------- */}
        <div
          className={`scroll-bar fixed top-0 left-0 h-full w-64 bg-gradient-to-b from-green-800 to-green-900 border-r border-green-700 shadow-xl z-40 transform transition-transform duration-300 lg:translate-x-0 ${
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
                      <span>{name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* -------- OVERLAY -------- */}
        {show && (
          <div
            className="fixed inset-0 bg-black bg-opacity-30 z-30 lg:hidden"
            onClick={() => setShow(false)}
          />
        )}

        {/* -------- MAIN -------- */}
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
