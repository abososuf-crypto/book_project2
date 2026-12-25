export default function AboutPage() {
  const team = [
    {
      name: "مراد شهاب محمد الزيود",
      id: "2241528",
      role: "الباك إند وقاعدة البيانات (Backend & Database)",
      desc: "تصميم مخطط الكتاب (Book Schema)، مسارات CRUD الكاملة، وربط MongoDB Atlas والتحقق من ملكية الكتاب على السيرفر.",
    },
    {
      name: "محمد طارق فوزي القيسي",
      id: "2439161",
      role: "المصادقة والصلاحيات (Authentication & Authorization)",
      desc: "إنشاء User Schema، تشفير كلمات المرور بـ bcrypt، تسجيل الدخول والخروج، إدارة الجلسات والكوكيز وحماية المسارات.",
    },
    {
      name: "أسامة موسى أحمد المحيسن",
      id: "2241599",
      role: "الواجهة الأمامية والربط والنشر (Client & Deployment)",
      desc: "بناء واجهة React SPA، ربط الـ API عبر Axios و AuthContext، البحث والفلترة والترتيب، حالات التحميل والأخطاء والنشر على Render.",
    },
  ];

  const techs = [
    "React (Vite)",
    "React Router DOM",
    "Axios",
    "Node.js",
    "Express.js",
    "MongoDB & Mongoose",
    "express-session",
    "bcryptjs",
    "Render",
  ];

  return (
    <div
      style={{
        padding: "24px 20px 60px",
        color: "#f5f5f5",
        maxWidth: "1050px",
        margin: "0 auto",
      }}
    >
      {/* كرت تعريف المشروع */}
      <section
        style={{
          background: "#111827",
          border: "1px solid #374151",
          borderTop: "4px solid #e85a4f",
          borderRadius: "12px",
          padding: "24px",
          marginBottom: "24px",
          boxShadow: "0 12px 26px rgba(0,0,0,0.35)",
        }}
      >
        <h2 style={{ marginTop: 0, color: "#ffffff", fontSize: "1.6rem" }}>
          عن المشروع (About Books Library)
        </h2>
        <p style={{ color: "#d1d5db", lineHeight: "1.8" }}>
          <strong>مكتبة الكتب (Books Library)</strong> هي تطبيق ويب متكامل مبني
          باستخدام تقنيات <strong>MERN Stack</strong> (MongoDB, Express, React,
          Node.js) ضمن مساق{" "}
          <strong>Web Applications Programming and Engineering</strong>.
        </p>
        <p style={{ color: "#d1d5db", lineHeight: "1.8" }}>
          يتيح التطبيق للمستخدمين تصفح الكتب، البحث باسم الكتاب أو المؤلف،
          الفلترة حسب التصنيف، والترتيب حسب العنوان أو المؤلف أو السنة. كما
          يمكن للمستخدمين المسجلين إضافة كتب جديدة، وتعديل أو حذف كتبهم فقط،
          مع التحقق من الملكية (Ownership) على مستوى السيرفر وقاعدة البيانات
          لحماية بيانات كل مستخدم.
        </p>
      </section>

      {/* التقنيات المستخدمة */}
      <section
        style={{
          background: "#111827",
          border: "1px solid #374151",
          borderRadius: "12px",
          padding: "20px 24px",
          marginBottom: "24px",
        }}
      >
        <h3 style={{ marginTop: 0, color: "#e85a4f" }}>
          التقنيات المستخدمة (Technologies Used)
        </h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {techs.map((t) => (
            <span
              key={t}
              style={{
                background: "#1f2937",
                border: "1px solid #4b5563",
                borderRadius: "999px",
                padding: "6px 14px",
                fontSize: "13px",
                color: "#e5e7eb",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* فريق العمل */}
      <section>
        <h3 style={{ color: "#ffffff", fontSize: "1.35rem", marginBottom: "16px" }}>
          فريق العمل (Team Members)
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
            gap: "18px",
          }}
        >
          {team.map((member) => (
            <div
              key={member.id}
              style={{
                background: "#111827",
                border: "1px solid #374151",
                borderLeft: "4px solid #e85a4f",
                borderRadius: "10px",
                padding: "18px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                boxShadow: "0 8px 18px rgba(0,0,0,0.28)",
              }}
            >
              <h4 style={{ margin: 0, fontSize: "1.05rem", color: "#ffffff" }}>
                {member.name}
              </h4>

              <span
                style={{
                  fontSize: "13px",
                  color: "#60a5fa",
                  fontWeight: "bold",
                }}
              >
                الرقم الجامعي: {member.id}
              </span>

              <span
                style={{
                  fontSize: "13px",
                  color: "#fca5a5",
                  fontWeight: "600",
                }}
              >
                {member.role}
              </span>

              <p
                style={{
                  margin: "6px 0 0",
                  fontSize: "13.5px",
                  color: "#9ca3af",
                  lineHeight: "1.6",
                }}
              >
                {member.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}