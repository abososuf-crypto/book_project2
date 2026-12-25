import { useEffect, useState } from "react";

const empty = {
  title: "",
  author: "",
  category: "",
  year: "",
  image: "",
  note: "",
};

export default function BookForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editing) {
      setForm({
        title: editing.title || "",
        author: editing.author || "",
        category: editing.category || "",
        year: editing.year ?? "",
        image: editing.image || "",
        note: editing.note || "",
      });
    } else {
      setForm(empty);
    }
  }, [editing]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title.trim(),
        author: form.author.trim(),
        category: form.category.trim(),
        year: Number(form.year),
        image: form.image.trim(),
        note: form.note.trim(),
      };
      await onSave(payload);
      if (!editing) setForm(empty);
    } finally {
      setSaving(false);
    }
  };

  const inputStyle = {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #4b5563",
    background: "#111827",
    color: "#fff",
    fontSize: "14px",
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: "#1f2937",
        padding: "16px",
        borderRadius: "10px",
        border: "1px solid #374151",
        marginBottom: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        color: "#fff",
      }}
    >
      <h3 style={{ margin: 0 }}>
        {editing ? "تعديل الكتاب (Edit Book)" : "إضافة كتاب جديد (Add Book)"}
      </h3>

      <label htmlFor="bf-title">عنوان الكتاب (Title)</label>
      <input
        id="bf-title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
        style={inputStyle}
      />

      <label htmlFor="bf-author">المؤلف (Author)</label>
      <input
        id="bf-author"
        value={form.author}
        onChange={(e) => setForm({ ...form, author: e.target.value })}
        required
        style={inputStyle}
      />

      <label htmlFor="bf-category">التصنيف (Category)</label>
      <input
        id="bf-category"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
        required
        style={inputStyle}
      />

      <label htmlFor="bf-year">سنة النشر (Year)</label>
      <input
        id="bf-year"
        type="number"
        value={form.year}
        onChange={(e) => setForm({ ...form, year: e.target.value })}
        required
        style={inputStyle}
      />

      <label htmlFor="bf-image">رابط صورة الغلاف (Image URL)</label>
      <input
        id="bf-image"
        value={form.image}
        onChange={(e) => setForm({ ...form, image: e.target.value })}
        placeholder="https://..."
        style={inputStyle}
      />

      <label htmlFor="bf-note">ملاحظة / وصف (Note)</label>
      <textarea
        id="bf-note"
        rows={3}
        value={form.note}
        onChange={(e) => setForm({ ...form, note: e.target.value })}
        style={inputStyle}
      />

      <div style={{ display: "flex", gap: "10px", marginTop: "6px" }}>
        <button
          type="submit"
          disabled={saving}
          style={{
            padding: "8px 16px",
            borderRadius: "8px",
            border: "none",
            background: "#2563eb",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          {saving ? "جاري الحفظ..." : editing ? "حفظ التعديل" : "إضافة الكتاب"}
        </button>

        {editing && (
          <button
            type="button"
            onClick={onCancel}
            style={{
              padding: "8px 16px",
              borderRadius: "8px",
              border: "1px solid #6b7280",
              background: "transparent",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            إلغاء
          </button>
        )}
      </div>
    </form>
  );
}