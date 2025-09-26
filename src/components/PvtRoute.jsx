import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const PvtRoute = () => {
  const Token = localStorage.getItem("token");
  return (
    Token ? <Outlet /> : <Navigate to="/login" replace />
  )
};

export default PvtRoute;
