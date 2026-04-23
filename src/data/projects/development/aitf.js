export const aitf = {
  id: 3,
  title: "AITF — AI Talent Fair Platform",
  category: "Development",
  status: "Completed",
  icon: "Layout",
  images: [
    "/images/projects/development/aitf-hero.jpg",
    "/images/projects/development/aitf-cms-login.jpg",
    "/images/projects/development/aitf-cms-sections.jpg",
    "/images/projects/development/aitf-security-report.jpg",
    "/images/projects/development/aitf-improvement-draft.jpg"
  ],
  description: "Platform web full-stack monolitik berbasis Laravel yang mencakup Website Company Profile (15+ halaman dinamis), Content Management System komprehensif (33+ modul), Certificate Generator Engine (PDF/Image) otomatis, serta Dukungan Sistem Bilingual (ID/EN) penuh.",
  details: [
    "Public Website Dinamis: Landing page, News, Showcase Karya, Batch Program, dll.",
    "Admin CMS (33 Modul): Manajemen event, konten dinamis, hingga User & Role",
    "Certificate Generator: Bulk generate sertifikat PDF/Image multi-method & Email Blast",
    "Bilingual System (ID/EN): Menggunakan JSON configs & 13+ migrasi database khusus",
    "Security Hardening: Fake Login, Progressive Rate Limiting, XML/XXE Protection",
    "Hybrid Storage: Database MySQL (41 Models, 59 Migrations) dipadu JSON Config files"
  ],
  timeline: [
    { date: "Nov-Jan", event: "Database Design, Migrasi Backend Hardcode ke CMS" },
    { date: "Jan W1", event: "Development 33 Modul Admin & Integrasi Halaman Dinamis" },
    { date: "Jan W2", event: "Redesign UI/UX Hero Modern & Integrasi Library PDF" },
    { date: "Jan W3", event: "Integrasi Fitur Bilingual (ID/EN) & Translate JSON" },
    { date: "Jan W4", event: "Security Penetration Testing & Final Launch" }
  ],
  diagrams: [
    {
      title: "High-Level Architecture",
      description: "Arsitektur publik website dan panel admin CMS serta hubungannya dengan Data Layer.",
      code: `graph TB
    subgraph "🌐 Public Website"
        A["Landing Page /"]
        B["News /news"]
        C["Showcase /karya"]
        D["FAQ /faq"]
        E["Tentang /tentang"]
        F["Batch Program /program-batch"]
        G["Testimoni /testimoni"]
        H["Verify Certificate /verify"]
        I["Use Cases /use-cases/:slug"]
        J["Kontak /kontak"]
        K["Mitra /mitra"]
        L["Syarat /syarat-pendaftaran"]
        M["Timeline /timeline"]
        N["Manfaat /manfaat"]
        O["Output Program /output-program"]
    end

    subgraph "🔐 Admin CMS /admin"
        P["Dashboard"]
        Q["Event Management"]
        R["Certificate Generator"]
        S["News CMS"]
        T["FAQ CMS"]
        U["Showcase CMS"]
        V["Batch Management"]
        W["Mentor Management"]
        X["Mitra Management"]
        Y["Testimony CMS"]
        Z["Content Sections"]
        AA["Navbar / Footer / Hero"]
        AB["User Management"]
    end

    subgraph "🗄️ Data Layer"
        DB[(MySQL Database)]
        JSON["JSON Config Files"]
        FS["File Storage /uploads"]
    end

    A & B & C & D & E & F & G & H & I & J & K & L & M & N & O --> DB
    A & E --> JSON
    P & Q & R & S & T & U & V & W & X & Y & Z & AA & AB --> DB
    Z & AA --> JSON
    R --> FS`
    },
    {
      title: "Alur Request (MVC Pattern)",
      description: "Alur perjalanan HTTP Request dari User hingga menerima response HTML.",
      code: `sequenceDiagram
    participant U as User/Admin
    participant R as Routes (web.php)
    participant MW as Middleware
    participant C as Controller
    participant M as Model (Eloquent)
    participant DB as MySQL
    participant V as View (Blade)

    U->>R: HTTP Request
    R->>MW: Route Matching
    MW->>MW: Auth Check / Security / CSRF / Locale
    MW->>C: Pass to Controller
    C->>M: Query Data
    M->>DB: SQL Query
    DB-->>M: Result Set
    M-->>C: Eloquent Collection
    C->>V: Pass Data to View
    V-->>U: HTML Response`
    },
    {
      title: "Certificate Generation Flow",
      description: "Alur pembuatan sertifikat otomatis dari unggahan Excel hingga ke distribusinya via email.",
      code: `flowchart LR
    A["Admin Upload\\nExcel Participants"] --> B["Import via\\nMaatwebsite Excel"]
    B --> C["Save to DB\\n(participants table)"]
    C --> D["Select Template\\n(background + layout)"]
    D --> E["Bulk Generate\\nCertificates"]
    E --> F{"Method?"}
    F -->|DomPDF| G["Generate PDF"]
    F -->|Browsershot| H["Generate Image"]
    F -->|Snappy| I["wkhtmltopdf"]
    G & H & I --> J["Save to /uploads"]
    J --> K["Email Blast\\nvia SMTP"]
    J --> L["Download ZIP"]
    J --> M["Public Verify\\n/verify"]`
    },
    {
      title: "Entity Relationship Diagram",
      description: "Struktur database relasional yang menghubungkan Batch, Peserta, Sertifikat, dll.",
      code: `erDiagram
    USERS {
        int id PK
        string name
        string email
    }

    BATCHES {
        int id PK
        string title
        boolean is_upcoming
    }

    USE_CASES {
        int id PK
        int batch_id FK
        string title
    }

    MENTORS {
        int id PK
        int batch_id FK
        string name
    }

    MITRAS {
        int id PK
        int batch_id FK
        string name
    }

    TIMELINES {
        int id PK
        int batch_id FK
        string title
    }

    EVENTS {
        int id PK
        string name
    }

    PARTICIPANTS {
        int id PK
        int event_id FK
        string name
    }

    CERTIFICATES {
        int id PK
        int participant_id FK
    }

    CERTIFICATE_TEMPLATES {
        int id PK
        string name
    }

    BATCHES ||--o{ USE_CASES : has
    BATCHES ||--o{ MENTORS : has
    BATCHES ||--o{ MITRAS : has
    BATCHES ||--o{ TIMELINES : has
    EVENTS ||--o{ PARTICIPANTS : has
    PARTICIPANTS ||--o{ CERTIFICATES : has
    CERTIFICATE_TEMPLATES ||--o{ CERTIFICATES : uses`
    },
    {
      title: "Sistem Bilingual (ID/EN) Flow",
      description: "Bagaimana sistem mendeteksi locale dan menerjemahkan konten dinamis dari database dan file JSON.",
      code: `flowchart LR
    A["User Request"] --> B{"Locale?"}
    B -->|id| C["id.json\\n(23.8 KB)"]
    B -->|en| D["en.json\\n(23.5 KB)"]
    C --> E["Blade Template\\n__('key')"]
    D --> E
    E --> F["Bilingual Columns\\ntitle / title_en\\ncontent / content_en"]
    F --> G["Rendered Page"]`
    },
    {
      title: "Admin Content Management Flow",
      description: "Alur kerja Admin dalam mengelola berbagai modul situs AITF.",
      code: `flowchart TD
    A["Admin Login\\n/dashboard-AITF"] --> B["Dashboard\\nStatistik Overview"]
    B --> C{"Pilih Module"}

    C --> D["Batch Management"]
    D --> D1["CRUD Batch & Nested Items"]

    C --> E["Event & Certificate"]
    E --> E1["Event & Participants"]
    E1 --> E4["Generate Certificates & Blast"]

    C --> F["Content Management"]
    F --> F1["News & FAQ CRUD"]

    C --> G["Site Configuration"]
    G --> G1["Navbar, Hero, & Sections"]`
    },
    {
      title: "Public User Journey",
      description: "Alur navigasi publik dari halaman depan menuju eksplorasi fitur spesifik.",
      code: `flowchart LR
    A["Visitor"] --> B["Landing Page"]
    B --> C["Explore Program"]
    C --> D["Batch Details"]
    D --> E["Use Cases & Mentors"]
    B --> F["Read News"]
    B --> G["View Showcase"]
    B --> H["Verify Certificate"]
    H --> I{"Valid?"}
    I -->|Yes| J["✅ Show Certificate"]
    I -->|No| K["❌ Not Found"]`
    }
  ],
  links: [
    { label: "aitalent.id", url: "https://aitalent.id/home/", icon: "Globe", color: "bg-purple-100 text-purple-600" },
    { label: "Draft Perbaikan", url: "https://docs.google.com/spreadsheets/d/10UATO5BmaLSJVALlwGRCle1aqXEeot73P9ptPYUf9jY/edit?gid=1811584330#gid=1811584330", icon: "FileText", color: "bg-blue-100 text-blue-600" }
  ]
};
