export const nabilaLms = {
  id: 16,
  title: "Revamp LMS Landing Page (Nabila)",
  category: "Development",
  status: "Completed",
  icon: "Palette",
  description: "Perombakan total (Revamp) pada antarmuka pengguna (UI) dan pengalaman pengguna (UX) halaman depan platform Maxy oleh Nabila Melsyana. Mengimplementasikan Premium Design System, animasi CSS tingkat lanjut, dan arsitektur Multi-bahasa.",
  details: [
    "Premium Design System: Penggunaan variabel CSS kustom, blur backdrop-filter, dan tipografi Darker Grotesque dengan gradient shift",
    "Pembangunan Landing Page B2B: Pembuatan 6 halaman sektor (K12, Univ, Corp, Gov, dll) dari nol dengan grid responsif untuk 200+ aset presentasi",
    "Komponen Interaktif 3D: Implementasi efek hover cubic-bezier pada kartu Event yang memberikan ilusi elemen melompat 8px ke atas",
    "Otentikasi & Form: Refactoring file login/register menggunakan Flexbox dengan animasi fadeIn lambat dan cincin cahaya biru pada input",
    "Sistem Multi-bahasa (i18n): Integrasi transisi bahasa via Navbar dropdown yang dikendalikan secara permanen oleh Middleware SetLocale Laravel"
  ],
  timeline: [
    { date: "Phase 1", event: "Redesign Home Page dengan CSS Keyframes Blob & Floating Cards" },
    { date: "Phase 2", event: "Pembangunan 6 Halaman B2B Sector Landing Pages" },
    { date: "Phase 3", event: "Revamp Blog, Event Cards, dan Halaman Corporate (About/Partners)" },
    { date: "Phase 4", event: "Restrukturisasi Halaman Karir, Bootcamp, dan Form Otentikasi" },
    { date: "Phase 5", event: "Implementasi Middleware Language System (ID/EN) secara global" }
  ],
  diagrams: [
    {
      title: "Arsitektur Sistem Multi-bahasa (SetLocale)",
      description: "Alur perpindahan bahasa yang diatur oleh Middleware Laravel untuk mengubah dictionary blade secara global.",
      code: `sequenceDiagram
    participant User
    participant Navbar
    participant Routes as Laravel Routes
    participant Middleware as SetLocale.php
    participant App as Laravel Engine

    User->>Navbar: Klik dropdown bahasa (Contoh: EN)
    Navbar->>Routes: Request URL dengan ` + "`?lang=en`" + `
    Routes->>Middleware: Intercept Request
    Middleware->>Middleware: Simpan \`en\` ke Session / Cookies
    Middleware->>App: \`app()->setLocale('en')\`
    App-->>User: Render semua View dengan Dictionary English`
    },
    {
      title: "Alur Rendering Animasi CSS Interaktif",
      description: "Proses bagaimana halaman Otentikasi merender animasi fadeIn dan merespons interaksi fokus pengguna.",
      code: `flowchart TD
    A["Pengguna membuka halaman /login"] --> B["Render div.auth-container"]
    B --> C["Render kotak form.form-box"]
    C --> D["Trigger CSS Keyframes"]
    D --> E["animation: fadeIn 0.8s ease-out"]
    E --> F["Pengguna mulai mengetik di input"]
    F --> G["Trigger pseudo-class form-control:focus"]
    G --> H["Muncul cincin cahaya: box-shadow: 0 0 0 4px rgba(0,102,255,0.1)"]`
    },
    {
      title: "Struktur Revamp UI Komprehensif",
      description: "Peta ekosistem komponen antarmuka yang dibangun ulang menggunakan Premium Design System.",
      code: `graph TB
    subgraph "Core UI Revamp (Nabila Melsyana)"
        HOME["🏠 Home Page<br>Premium Design System"]
        SECTORS["🏢 B2B Sectors<br>K12, Univ, Gov, Corp"]
        BLOG["📰 Blog & Event<br>Search Glow & 3D Cards"]
        AUTH["🔐 Authentication<br>FadeIn & Focus Rings"]
        CORP["🤝 Corporate Pages<br>About Us & Partners"]
    end
    
    HOME --> |"CSS Keyframes"| H1["corpBlobA & corpBlobB Animations"]
    SECTORS --> |"200+ Assets"| S1["Responsive Grid + CSS Theme Variables"]
    BLOG --> |"Hover Physics"| B1["cubic-bezier Scale & Transform"]
    AUTH --> |"Flexbox Layout"| A1["Smooth glowing inputs"]
    CORP --> |"i18n Translation"| C1["Laravel Dictionary Sync"]`
    }
  ],
  links: []
};
