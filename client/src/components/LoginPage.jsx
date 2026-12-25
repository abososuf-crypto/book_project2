import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate("/"); // نجح الدخول → الرئيسية
    } catch (err) {
      setError(err.response?.data?.message || "فشل تسجيل الدخول. تأكد من البيانات أو من تشغيل السيرفر.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #4b5563",
    background: "#111827",
    color: "#fff",
    fontSize: "14px",
  };

  const btnStyle = {
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    background: "#2563eb",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "8px",
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", padding: "20px", color: "#fff" }}>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          background: "#1f2937",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #374151",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "8px" }}>
          تسجيل الدخول (Login)
        </h2>

        {error && (
          <p
            style={{
              background: "#7f1d1d",
              color: "#fecaca",
              padding: "8px",
              borderRadius: "6px",
              fontSize: "14px",
            }}
          >
            {error}
          </p>
        )}

        <label htmlFor="login-email">البريد الإلكتروني (Email)</label>
        <input
          id="login-email"
          type="email"
          placeholder="example@mail.com"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
          style={inputStyle}
        />

        <label htmlFor="login-password">كلمة المرور (Password)</label>
        <input
          id="login-password"
          type="password"
          placeholder="••••••"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
          style={inputStyle}
        />

        <button type="submit" disabled={loading} style={btnStyle}>
          {loading ? "جاري تسجيل الدخول..." : "تسجيل الدخول (Login)"}
        </button>

        <p style={{ textAlign: "center", marginTop: "10px", fontSize: "14px", color: "#9ca3af" }}>
          ما عندك حساب؟{" "}
          <Link to="/register" style={{ color: "#60a5fa" }}>
            إنشاء حساب (Register)
          </Link>
        </p>
      </form>
    </div>
  );
}