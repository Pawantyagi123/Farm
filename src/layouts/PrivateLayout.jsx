import React from "react";
import { Outlet } from "react-router-dom";
import Dashboard from "../components/dashboard/Dashboard";

const PrivateLayout = () => {
  return (
    <div >
      <Dashboard /> {/* Dashboard and subroutes content only */}
    </div>
  );
};

export default PrivateLayout;
