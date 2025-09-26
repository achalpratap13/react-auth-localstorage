import React from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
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
        backgroundColor: "lightblue",
      }}
    >
      <h1>About</h1>
      <button
        onClick={handleClick}
        style={{
          padding: "8px 9px",
          fontSize: "18px",
          border: "none",
          borderRadius: "4px",
          backgroundColor: "#007bff",
          color: "#fff",
          cursor: "pointer",
          margin: "18px",
        }}
      >
        Move To Home{" "}
      </button>
    </div>
  );
};

export default About;
