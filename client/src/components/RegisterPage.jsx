import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate("/"); // نجح التسجيل → الرئيسية
    } catch (err) {
      setError(err.response?.data?.message || "فشل إنشاء الحساب. تأكد من البيانات أو من تشغيل السيرفر.");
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
    background: "#16a34a",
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
          إنشاء حساب (Register)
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

        <label htmlFor="reg-name">الاسم الكامل (Full Name)</label>
        <input
          id="reg-name"
          type="text"
          placeholder="مثال: أحمد محمد"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          style={inputStyle}
        />

        <label htmlFor="reg-email">البريد الإلكتروني (Email)</label>
        <input
          id="reg-email"
          type="email"
          placeholder="example@mail.com"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
          style={inputStyle}
        />

        <label htmlFor="reg-password">كلمة المرور (6 أحرف على الأقل)</label>
        <input
          id="reg-password"
          type="password"
          minLength={6}
          placeholder="••••••"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
          style={inputStyle}
        />

        <button type="submit" disabled={loading} style={btnStyle}>
          {loading ? "جاري إنشاء الحساب..." : "إنشاء حساب (Register)"}
        </button>

        <p style={{ textAlign: "center", marginTop: "10px", fontSize: "14px", color: "#9ca3af" }}>
          عندك حساب أصلاً؟{" "}
          <Link to="/login" style={{ color: "#60a5fa" }}>
            تسجيل الدخول (Login)
          </Link>
        </p>
      </form>
    </div>
  );
}