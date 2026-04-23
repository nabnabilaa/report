export const comptia = {
  id: 17,
  title: "AI-CompTIA (Interactive Learning)",
  category: "AI & Data",
  status: "Completed",
  icon: "Cpu",
  description: "Aplikasi pembelajaran interaktif (Single Page Application) berbasis React 19 dan Vite untuk mempersiapkan pengguna menghadapi sertifikasi global CompTIA AI Essentials.",
  details: [
    "Monolith Architecture: Seluruh logika 9 halaman modul dirender dari satu file utama App.jsx (81KB) dengan navigasi dinamis berbasis state",
    "Simulasi Interaktif: Simulasi animasi token LLM, hierarki berlapis (Nested Concentric), dan Terminal Style Code Blocks",
    "UI/UX Patterns: Menggunakan Glassmorphism (backdrop-blur), Gradient Cards, WhatsApp Chat Bubbles untuk perbandingan prompt, dan sistem klasifikasi Traffic Light",
    "Kurikulum AI: Menekankan pada perbedaan Tool vs Model, Framework Prompting RCTFA, verifikasi halusinasi, dan konsep Minimum Viable Context",
    "State Management: Sistem auto-progression menggunakan useEffect timers untuk transisi otomatis dalam simulasi probabilitas prediksi token"
  ],
  timeline: [
    { date: "Phase 1", event: "Setup Vite + React 19 + TailwindCSS v4 Monolith" },
    { date: "Phase 2", event: "Pengembangan Core UI Glassmorphism & State Router" },
    { date: "Phase 3", event: "Implementasi 9 Halaman Modul (Hierarki AI, Simulasi LLM, RCTFA)" },
    { date: "Phase 4", event: "Penambahan Micro-animations & Terminal/Chat UI Patterns" }
  ],
  diagrams: [
    {
      title: "Arsitektur Komponen Monolith (App.jsx)",
      description: "Struktur rendering aplikasi di mana semua halaman (Page 1-9) dimuat secara dinamis dalam satu kontainer.",
      code: `graph TD
    A["🏠 App.jsx<br/>(Root Component)"]
    A --> NAV["📌 Navbar<br/>Navigation + Step Indicator"]
    A --> MAIN["📦 Main Container<br/>Glassmorphism Card"]
    A --> BOTTOM["⬇️ Bottom Navigation<br/>Prev / Next Buttons"]

    MAIN --> P1["📄 Page1<br/>CompTIA Pitch"]
    MAIN --> P2["📄 Page2<br/>Pengantar & Realita"]
    MAIN --> P3["📄 Page3<br/>Hierarki AI"]
    MAIN --> P4["📄 Page4<br/>Simulasi LLM"]
    MAIN --> P5["📄 Page5<br/>Framework RCTFA"]
    MAIN --> P6["📄 Page6<br/>Teknik Lanjutan"]
    MAIN --> P7["📄 Page7<br/>Halusinasi & Verifikasi"]
    MAIN --> P8["📄 Page8<br/>Privasi & Keamanan"]
    MAIN --> P9["📄 Page9<br/>Workflow AI"]

    style A fill:#f97316,color:#fff,stroke:#ea580c
    style NAV fill:#1e293b,color:#fff,stroke:#334155
    style MAIN fill:#fff,color:#1e293b,stroke:#e2e8f0
    style BOTTOM fill:#f1f5f9,color:#475569,stroke:#cbd5e1`
    },
    {
      title: "User Flow Diagram",
      description: "Peta perjalanan pengguna melintasi 9 halaman kurikulum interaktif bertahap.",
      code: `flowchart LR
    START(["🚀 User Masuk"])
    START --> P1["Page 1<br/>CompTIA Pitch"]
    P1 -->|Klik 'Mulai'| P2["Page 2<br/>Pengantar"]
    P2 -->|Lanjutkan| P3["Page 3<br/>Hierarki AI"]
    P3 -->|Lanjutkan| P4["Page 4<br/>Simulasi LLM"]
    P4 -->|Lanjutkan| P5["Page 5<br/>Framework RCTFA"]
    P5 -->|Lanjutkan| P6["Page 6<br/>Teknik Lanjutan"]
    P6 -->|Lanjutkan| P7["Page 7<br/>Verifikasi"]
    P7 -->|Lanjutkan| P8["Page 8<br/>Keamanan Data"]
    P8 -->|Lanjutkan| P9["Page 9<br/>Workflow & Penutup"]
    P9 -->|Selesai Modul| CERT(["🏆 Ambil Sertifikasi"])

    P2 -.->|Kembali| P1
    P3 -.->|Kembali| P2
    P4 -.->|Kembali| P3
    P5 -.->|Kembali| P4
    P6 -.->|Kembali| P5
    P7 -.->|Kembali| P6
    P8 -.->|Kembali| P7
    P9 -.->|Kembali| P8

    style START fill:#f97316,color:#fff,stroke:#ea580c
    style CERT fill:#10b981,color:#fff,stroke:#059669`
    },
    {
      title: "State Management Flow",
      description: "Pohon keputusan internal yang mengontrol navigasi dan simulasi animasi dalam halaman.",
      code: `stateDiagram-v2
    [*] --> Page1 : currentPage = 1
    Page1 --> Page2 : nextPage()
    Page2 --> Page3 : nextPage()
    Page3 --> Page4 : nextPage()
    Page4 --> Page5 : nextPage()
    Page5 --> Page6 : nextPage()
    Page6 --> Page7 : nextPage()
    Page7 --> Page8 : nextPage()
    Page8 --> Page9 : nextPage()
    Page9 --> [*] : Selesai Modul

    Page2 --> Page1 : prevPage()
    Page3 --> Page2 : prevPage()
    Page4 --> Page3 : prevPage()
    Page5 --> Page4 : prevPage()
    Page6 --> Page5 : prevPage()
    Page7 --> Page6 : prevPage()
    Page8 --> Page7 : prevPage()
    Page9 --> Page8 : prevPage()

    state Page3 {
        [*] --> genai
        genai --> ai : Click
        ai --> ml : Click
        ml --> dl : Click
        dl --> genai : Click
    }

    state Page4 {
        [*] --> Step0_Idle
        Step0_Idle --> Step1_Typing : Play
        Step1_Typing --> Step2_Context : Auto 800ms
        Step2_Context --> Step3_Predict : Auto 1500ms
        Step3_Predict --> Step4_Output : Auto 2000ms
        Step4_Output --> Step0_Idle : Reset
    }

    state Page5 {
        [*] --> Tab_R
        Tab_R --> Tab_C : Click
        Tab_C --> Tab_T : Click
        Tab_T --> Tab_F : Click
        Tab_F --> Tab_A : Click
    }`
    },
    {
      title: "Kurikulum & Hierarki Konten",
      description: "Pembagian materi dari dasar hierarki AI hingga kerangka etika dan keamanan data.",
      code: `graph TB
    ROOT["🎯 CompTIA AI Essentials<br/>Kurikulum Pembelajaran"]

    ROOT --> MOD1["📘 Modul 1: Pengantar<br/>(Page 1-2)"]
    ROOT --> MOD2["🧠 Modul 2: Konsep AI<br/>(Page 3-4)"]
    ROOT --> MOD3["🛠️ Modul 3: Prompt Engineering<br/>(Page 5-6)"]
    ROOT --> MOD4["🔒 Modul 4: Safety & Ethics<br/>(Page 7-8)"]
    ROOT --> MOD5["🚀 Modul 5: Implementasi<br/>(Page 9)"]

    MOD1 --> M1A["Ekosistem CompTIA"]
    MOD1 --> M1B["Gap 'Memakai' vs 'Mengarahkan'"]
    MOD1 --> M1C["Statistik Penggunaan AI"]

    MOD2 --> M2A["Hierarki: AI → ML → DL → GenAI"]
    MOD2 --> M2B["Model vs Tool"]
    MOD2 --> M2C["Token Prediction Simulation"]
    MOD2 --> M2D["Probabilistic Nature of LLMs"]

    MOD3 --> M3A["Framework RCTFA<br/>Role-Context-Task-Format-Audience"]
    MOD3 --> M3B["Perbandingan Prompt Pemula vs Expert"]
    MOD3 --> M3C["5 Teknik Lanjutan"]

    MOD4 --> M4A["Anatomi Halusinasi AI"]
    MOD4 --> M4B["Radar Confidence Language"]
    MOD4 --> M4C["4 Strategi Verifikasi"]
    MOD4 --> M4D["Klasifikasi Data Traffic Light"]
    MOD4 --> M4E["Minimum Viable Context"]
    MOD4 --> M4F["Praktik Anonimisasi"]

    MOD5 --> M5A["AI sebagai Guru"]
    MOD5 --> M5B["AI sebagai Partner Kreatif"]
    MOD5 --> M5C["AI sebagai Otomator"]

    style ROOT fill:#f97316,color:#fff,stroke:#ea580c
    style MOD1 fill:#fef3c7,color:#92400e,stroke:#f59e0b
    style MOD2 fill:#dbeafe,color:#1e40af,stroke:#3b82f6
    style MOD3 fill:#fce7f3,color:#9d174d,stroke:#ec4899
    style MOD4 fill:#fef2f2,color:#991b1b,stroke:#ef4444
    style MOD5 fill:#ecfdf5,color:#065f46,stroke:#10b981`
    }
  ],
  links: []
};
