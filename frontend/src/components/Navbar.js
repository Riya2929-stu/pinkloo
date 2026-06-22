import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px 40px",
      background: "rgba(255,255,255,0.6)",
      backdropFilter: "blur(10px)",
      position: "sticky",
      top: "0",
      zIndex: "100",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
    }}>
      
      <h2 style={{ color: "#ff4fa3" }}>PinkLoo 🎀</h2>

      <div style={{ display: "flex", gap: "25px" }}>
        <Link to="/">Home</Link>
        <Link to="/discussion">Discussion</Link>
        <Link to="/login">Login</Link>
      </div>

      <div>👤</div>
    </div>
  );
}

export default Navbar;