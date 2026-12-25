import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

// 1) نعمل "صندوق" لحفظ حالة المستخدم
const AuthContext = createContext();

// 2) hook جاهز عشان أي صفحة تستخدمه بسهولة
export const useAuth = () => useContext(AuthContext);

// 3) المكوّن اللي يغلّف التطبيق كله ويعطي الحالة لكل الصفحات
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // عند فتح الموقع أول مرة: نسأل السيرفر إذا في مستخدم مسجل
    useEffect(() => {
    api
      .get("/auth/me")
      .then((res) => setUser(res.data.user || res.data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const register = async (name, email, password) => {
    const res = await api.post("/auth/register", { name, email, password });
    setUser(res.data.user || res.data);
    return res.data;
  };

  const login = async (email, password) => {
    const res = await api.post("/auth/login", { email, password });
    setUser(res.data.user || res.data);
    return res.data;
  };

  // تسجيل الخروج
  const logout = async () => {
    await api.post("/auth/logout");
    setUser(null);
  };

  // نمرر كل شي لكل الصفحات اللي جوا التطبيق
  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}