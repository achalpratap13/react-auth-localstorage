import React from "react";
import { Outlet, useNavigate } from "react-router-dom";

const Dashbord = () => {
  const navigate = useNavigate();

  function handleClick() {
    navigate("/");
  }

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "lightgreen",
      }}
    >
      <h1>Dashboard</h1>
      <button onClick={handleClick} style={{padding: "8px 9px",
          fontSize: "15px",
          border: "none",
          borderRadius: "4px",
          backgroundColor: "#007bff",
          color: "#fff",
          cursor: "pointer",
          margin: "18px",}}>BACK TO HOME</button>
      <Outlet />
    </div>
   
  );
};

export default Dashbord;
