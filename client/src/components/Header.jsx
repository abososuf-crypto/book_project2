import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { user, loading, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const baseStyle = {
    padding: "8px 18px",
    borderRadius: "999px",
    background: "#374151",
    color: "#fff",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "bold",
    border: "2px solid transparent",
    cursor: "pointer",
  };

  const activeStyle = {
    ...baseStyle,
    border: "2px solid #ef4444",
    background: "#1f2937",
  };

  return (
    <header
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        gap: "12px",
        padding: "16px",
        borderBottom: "1px solid #374151",
      }}
    >
      <Link
        to="/"
        style={location.pathname === "/" ? activeStyle : baseStyle}
      >
        الكتب (Main)
      </Link>

      {loading ? (
        <span style={{ color: "#9ca3af" }}>...</span>
      ) : user ? (
        <>
          <span style={{ color: "#93c5fd", fontWeight: "bold" }}>
            👤 {user.name}
          </span>
          <button onClick={handleLogout} style={baseStyle}>
            تسجيل الخروج (Logout)
          </button>
        </>
      ) : (
        <>
          <Link
            to="/login"
            style={location.pathname === "/login" ? activeStyle : baseStyle}
          >
            تسجيل الدخول (Login)
          </Link>
          <Link
            to="/register"
            style={location.pathname === "/register" ? activeStyle : baseStyle}
          >
            إنشاء حساب (Register)
          </Link>
        </>
      )}

      <Link
        to="/about"
        style={location.pathname === "/about" ? activeStyle : baseStyle}
      >
        عن المشروع (About)
      </Link>
    </header>
  );
}