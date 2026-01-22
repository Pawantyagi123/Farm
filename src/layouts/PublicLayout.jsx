import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/navigation/Navbar/Navbar";
import Footer from "../components/navigation/Footer/Footer";

const PublicLayout = () => {
  return (
    <div className="notranslate">
      <Navbar />
      <Outlet /> 
      <Footer />
    </div>
  );
};

export default PublicLayout;
