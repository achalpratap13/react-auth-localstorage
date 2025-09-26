import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";  
import Logout from "./Logout";

const Navbar = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        padding: "10px",
        backgroundColor: "green",
        fontSize: "20px",
        fontWeight: "bold",
      }}
    >
      <ul
        style={{
          display: "flex",
          listStyleType: "none",
          margin: 0,
          padding: 0,
        }}
      >
        <li style={{ marginRight: "10px" }}>
          <NavLink
            style={{ color: "white", textDecoration: "none" }}
            to="/"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {" "}
            Home{" "}
          </NavLink>
        </li>
        <li style={{ marginRight: "10px" }}>
          <NavLink
            style={{ color: "white", textDecoration: "none" }}
            to="/about"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {" "}
            About{" "}
          </NavLink>
        </li>
        <li style={{ marginRight: "10px" }}>
          <NavLink
            style={{ color: "white", textDecoration: "none" }}
            to="/dashboard"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {" "}
            Dashboard{" "}
          </NavLink>
        </li>
      </ul>
      <Logout  />
    </div>
  );
};

export default Navbar;
