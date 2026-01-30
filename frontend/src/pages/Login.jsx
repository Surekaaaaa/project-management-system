import { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import "../styles/global.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [copiedField, setCopiedField] = useState("");
  const navigate = useNavigate();

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(""), 2000);
  };

  const login = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("justLoggedIn", "true");

      // Redirect based on role
      if (res.data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    }
  };

  return (
    <div className="auth-container">
      <div className="glass login">
        <h2>Login</h2>

        {error && <p style={{ color: "#ef4444", marginBottom: "10px", fontSize: "14px" }}>{error}</p>}

        <form onSubmit={login}>
          <input
            placeholder="Email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "12px",
                top: "50%",
                transform: "translateY(-30%)",
                cursor: "pointer",
                fontSize: "18px",
                userSelect: "none"
              }}
              title={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          <div style={{
            margin: "15px 0",
            padding: "12px",
            background: "rgba(255, 255, 255, 0.2)",
            borderRadius: "8px",
            fontSize: "13px",
            color: "white",
            textAlign: "left"
          }}>
            <p style={{ fontWeight: "bold", marginBottom: "4px" }}>Sample Admin Credentials:</p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <p style={{ margin: 0 }}>Email: <span style={{ fontWeight: "600", color: "#fbbf24" }}>admin@gmail.com</span></p>
              <button
                onClick={(e) => { e.preventDefault(); handleCopy("admin@gmail.com", "email"); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px', padding: '0 4px', opacity: 0.8 }}
                title="Copy Email"
              >
                {copiedField === "email" ? "✅" : "📋"}
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <p style={{ margin: 0 }}>Password: <span style={{ fontWeight: "600", color: "#fbbf24" }}>admin123</span></p>
              <button
                onClick={(e) => { e.preventDefault(); handleCopy("admin123", "password"); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px', padding: '0 4px', opacity: 0.8 }}
                title="Copy Password"
              >
                {copiedField === "password" ? "✅" : "📋"}
              </button>
            </div>
          </div>

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
