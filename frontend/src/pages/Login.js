import React, { useState } from "react";
import { motion } from "framer-motion";

function Login() {

  const [isLogin, setIsLogin] = useState(true);

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #ff9ecf, #ffe6f0)"
    }}>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: "rgba(255,255,255,0.4)",
          backdropFilter: "blur(15px)",
          padding: "40px",
          borderRadius: "20px",
          width: "350px",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
        }}
      >

        <h2 style={{ color: "#ff4fa3" }}>
          {isLogin ? "Login 💖" : "Register 🎀"}
        </h2>

        <input placeholder="Email"
          style={inputStyle}
        />

        <input placeholder="Password"
          type="password"
          style={inputStyle}
        />

        {!isLogin && (
          <input placeholder="Confirm Password"
            type="password"
            style={inputStyle}
          />
        )}

        <button style={btnStyle}>
          {isLogin ? "Login" : "Register"}
        </button>

        <p style={{ marginTop: "15px" }}>
          {isLogin ? "New user?" : "Already have account?"}
          <span
            onClick={() => setIsLogin(!isLogin)}
            style={{
              color: "#ff4fa3",
              cursor: "pointer",
              marginLeft: "5px"
            }}
          >
            {isLogin ? "Register" : "Login"}
          </span>
        </p>

      </motion.div>

    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "10px",
  border: "none"
};

const btnStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "20px",
  border: "none",
  background: "#ff4fa3",
  color: "white",
  marginTop: "10px",
  cursor: "pointer"
};

export default Login;