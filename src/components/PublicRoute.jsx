import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const PublicRoute = () => {
  const token = localStorage.getItem("token");

  // Agar token hai -> matlab login hai -> fir / pe bhej do
  return token ? <Navigate to="/" replace /> : <Outlet />;
};

export default PublicRoute;
