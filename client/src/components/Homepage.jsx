import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import BookForm from "./BookForm";

export default function HomePage() {
  const { user } = useAuth();

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState("الكل");
  const [sortBy, setSortBy] = useState("title-asc");

  const [editing, setEditing] = useState(null);
  const [selectedBook, setSelectedBook] = useState(null);

  const loadBooks = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/books");
      const data = Array.isArray(res.data) ? res.data : res.data.books || [];
      setBooks(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "فشل جلب الكتب من السيرفر. تأكد من تشغيل الـ API."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const categories = [
    "الكل",
    ...new Set(books.map((b) => b.category).filter(Boolean)),
  ];

  const filteredAndSortedBooks = books
    .filter((book) => {
      const q = searchText.trim().toLowerCase();
      if (q) {
        const titleMatch = (book.title || "").toLowerCase().includes(q);
        const authorMatch = (book.author || "").toLowerCase().includes(q);
        if (!titleMatch && !authorMatch) return false;
      }
      if (category !== "الكل" && book.category !== category) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "title-asc")
        return (a.title || "").localeCompare(b.title || "");
      if (sortBy === "title-desc")
        return (b.title || "").localeCompare(a.title || "");
      if (sortBy === "author-asc")
        return (a.author || "").localeCompare(b.author || "");
      if (sortBy === "author-desc")
        return (b.author || "").localeCompare(a.author || "");
      if (sortBy === "year-desc") return (b.year || 0) - (a.year || 0);
      return 0;
    });

  const handleSave = async (payload) => {
    setError("");
    setSuccess("");
    try {
      if (editing) {
        const res = await api.put(`/books/${editing._id}`, payload);
        setBooks((prev) =>
          prev.map((b) => (b._id === editing._id ? res.data : b))
        );
        setSuccess("تم تعديل الكتاب بنجاح (Success)");
      } else {
        const res = await api.post("/books", payload);
        setBooks((prev) => [res.data, ...prev]);
        setSuccess("تمت إضافة الكتاب بنجاح (Success)");
      }
      setEditing(null);
    } catch (err) {
      setError(err.response?.data?.message || "فشل حفظ الكتاب");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("هل أنت متأكد من حذف هذا الكتاب؟")) return;
    setError("");
    setSuccess("");
    try {
      await api.delete(`/books/${id}`);
      setBooks((prev) => prev.filter((b) => b._id !== id));
      setSuccess("تم حذف الكتاب بنجاح (Success)");
    } catch (err) {
      setError(err.response?.data?.message || "فشل حذف الكتاب");
    }
  };

  const handleView = async (id) => {
    setError("");
    try {
      const res = await api.get(`/books/${id}`);
      setSelectedBook(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "فشل جلب تفاصيل الكتاب");
    }
  };

  return (
    <div style={{ padding: "20px", color: "#fff", maxWidth: "1200px", margin: "0 auto" }}>
      <h2>قائمة الكتب ({filteredAndSortedBooks.length})</h2>

      {error && (
        <p style={{ background: "#7f1d1d", color: "#fecaca", padding: "10px", borderRadius: "8px" }}>
          {error}
        </p>
      )}
      {success && (
        <p style={{ background: "#14532d", color: "#bbf7d0", padding: "10px", borderRadius: "8px" }}>
          {success}
        </p>
      )}

      {user ? (
        <BookForm
          editing={editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      ) : (
        <p style={{ color: "#9ca3af", marginBottom: "16px" }}>
          سجّل الدخول لإضافة أو تعديل أو حذف الكتب.
        </p>
      )}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="...بحث باسم الكتاب أو المؤلف"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{
            flex: 1,
            minWidth: "200px",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #4b5563",
            background: "#1f2937",
            color: "#fff",
          }}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #4b5563",
            background: "#1f2937",
            color: "#fff",
          }}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              التصنيف: {c}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #4b5563",
            background: "#1f2937",
            color: "#fff",
          }}
        >
          <option value="title-asc">الترتيب: العنوان (أ-ي) / A-Z</option>
          <option value="title-desc">الترتيب: العنوان (ي-أ) / Z-A</option>
          <option value="author-asc">الترتيب: المؤلف (أ-ي)</option>
          <option value="author-desc">الترتيب: المؤلف (ي-أ)</option>
          <option value="year-desc">الترتيب: السنة (الأحدث)</option>
        </select>

        <button
          type="button"
          onClick={() => {
            setSearchText("");
            setCategory("الكل");
            setSortBy("title-asc");
          }}
          style={{
            padding: "10px 14px",
            borderRadius: "8px",
            border: "1px solid #6b7280",
            background: "#374151",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          مسح الفلاتر (Reset)
        </button>
      </div>

      {loading ? (
        <p style={{ textAlign: "center", color: "#9ca3af" }}>جاري تحميل الكتب (Loading...)</p>
      ) : filteredAndSortedBooks.length === 0 ? (
        <p style={{ textAlign: "center", color: "#9ca3af" }}>لا توجد كتب لعرضها حالياً (Empty State)</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "16px" }}>
          {filteredAndSortedBooks.map((book) => {
            const ownerId = book.owner?._id || book.owner || null;
            const isOwner = user && ownerId && String(ownerId) === String(user._id);
            const coverSrc = book.image || "";

            return (
              <div
                key={book._id}
                style={{
                  background: "#111827",
                  border: "1px solid #374151",
                  borderRadius: "12px",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {coverSrc ? (
                  <img
                    src={coverSrc}
                    alt={book.title}
                    style={{ width: "100%", height: "260px", objectFit: "cover" }}
                  />
                ) : (
                  <div
                    style={{
                      height: "260px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "#1f2937",
                      color: "#9ca3af",
                      fontSize: "16px",
                      padding: "10px",
                      textAlign: "center",
                    }}
                  >
                    {book.title}
                  </div>
                )}

                <div style={{ padding: "12px", flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
                  <h3 style={{ margin: 0, fontSize: "16px" }}>{book.title}</h3>
                  <p style={{ margin: 0, color: "#9ca3af", fontSize: "14px" }}>{book.author}</p>
                  {book.category && <small style={{ color: "#60a5fa" }}>{book.category}</small>}
                  {book.year && <small style={{ color: "#6b7280" }}>السنة: {book.year}</small>}

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "auto", paddingTop: "8px" }}>
                    <button
                      onClick={() => handleView(book._id)}
                      style={{
                        padding: "6px 10px",
                        borderRadius: "6px",
                        border: "1px solid #4b5563",
                        background: "transparent",
                        color: "#fff",
                        cursor: "pointer",
                        fontSize: "13px",
                      }}
                    >
                      عرض
                    </button>

                    {isOwner && (
                      <>
                        <button
                          onClick={() => setEditing(book)}
                          style={{
                            padding: "6px 10px",
                            borderRadius: "6px",
                            border: "none",
                            background: "#2563eb",
                            color: "#fff",
                            cursor: "pointer",
                            fontSize: "13px",
                          }}
                        >
                          تعديل
                        </button>
                        <button
                          onClick={() => handleDelete(book._id)}
                          style={{
                            padding: "6px 10px",
                            borderRadius: "6px",
                            border: "none",
                            background: "#dc2626",
                            color: "#fff",
                            cursor: "pointer",
                            fontSize: "13px",
                          }}
                        >
                          حذف
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedBook && (
        <div
          onClick={() => setSelectedBook(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#1f2937",
              color: "#fff",
              padding: "20px",
              borderRadius: "12px",
              maxWidth: "480px",
              width: "100%",
              border: "1px solid #374151",
            }}
          >
            <h3>{selectedBook.title}</h3>
            <p><b>المؤلف:</b> {selectedBook.author}</p>
            {selectedBook.category && <p><b>التصنيف:</b> {selectedBook.category}</p>}
            {selectedBook.year && <p><b>السنة:</b> {selectedBook.year}</p>}
            {selectedBook.note && <p>{selectedBook.note}</p>}
            <button
              onClick={() => setSelectedBook(null)}
              style={{
                marginTop: "10px",
                padding: "8px 14px",
                borderRadius: "8px",
                border: "none",
                background: "#374151",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              إغلاق
            </button>
          </div>
        </div>
      )}
    </div>
  );
}