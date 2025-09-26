import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // --- Validation ---
    if (!formData.email || !formData.password) {
      alert("Please fill in both Email and Password!");
      return;
    }

    // simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address!");
      return;
    }

    console.log("result:", formData);

    localStorage.setItem("token", JSON.stringify(formData));
    navigate("/");
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage:
          "url('https://img.freepik.com/free-photo/black-friday-sales-sign-neon-light_23-2151833076.jpg?semt=ais_incoming&w=740&q=80')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        padding: "20px",
        borderRadius: "8px",
      }}
    >
      <h1
        style={{
          color: "#f2e4e4e3",
          fontSize: "40px",
          marginBottom: "20px",
        }}
      >
        Login
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: "#213143b9",
          backdropFilter: "blur(10px)",
          opacity: "75%",
          padding: "20px",
          borderRadius: "8px",
          boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
          display: "flex",
          flexDirection: "column",
          gap: "30px",
          width: "300px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", color: 'white' }}>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            onChange={changeHandler}
            value={formData.email}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px", color: 'white' }}>
          <label>Password:</label>
          <input
            type="password"
            name="password"
            onChange={changeHandler}
            value={formData.password}
          />
        </div>

        <button
          type="submit"
          style={{
            background: "#007bff",
            color: "white",
            padding: "12px",
            fontSize: "16px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
