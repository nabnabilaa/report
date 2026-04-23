export const lmsMaxy = {
  id: 10,
  title: "LMS & CMS Maxy",
  category: "Development",
  status: "Ongoing",
  icon: "Server",
  images: [
    "/images/projects/development/lms-maxy.png",
    "/images/projects/development/laravel-lms.png",
    "/images/projects/development/cms-maxy.png",
    "/images/projects/development/cms-laravel.png",
    "/images/projects/development/lms-exam.png"
  ],
  
  description: "Optimasi platform untuk menampung 10K user, meningkatkan engagement hingga 80%, dan memastikan 98% ketepatan waktu evaluasi mentor. Menggunakan arsitektur MVC 6-Tier yang kokoh dengan sistem manajemen course 5 level hierarki.",
  details: [
    "Infrastruktur: Upgrade LMS dan CMS versi Laravel 12, melakukan clearing storage serta fix beberapa bugs (Completed)",
    "Arsitektur Sistem: Menerapkan 6-Tier MVC Architecture (View, Route, Middleware, Controller, Model, Database)",
    "Sistem Keamanan: 3-Tier Role-Based Access Control (RBAC) (User -> AccessGroup -> AccessGroupDetail -> AccessMaster)",
    "Arsitektur Kursus: 5-Level Hierarki dari Course Template hingga Class Instance dan Submission Siswa",
    "Data Flow: Menggunakan AJAX + DataTables dengan Eloquent ORM di level Controller",
    "Engagement: Fitur Exam & Dashboard (Completed)",
    "Fitur: Certificate Mentor untuk Mempermudah (Completed)",
    "Engagement: Gamification System (Planning)",
    "AI Features: Job Matching & Chatbot (Planning)",
    "Mentor Tools: Dashboard Mentor Assessment (Planning)"
  ],
  timeline: [
    { date: "Jan W2-W3", event: "Upgrade Laravel 12 & Clearing Storage" },
    { date: "Jan W4", event: "Release Fitur Exam & Dashboard + Fix Bugs" },
    { date: "Next", event: "AI Implementation & Gamification" }
  ],
  diagrams: [
    {
      title: "CMS Main Architecture Map",
      description: "Peta struktur arsitektur utama CMS yang mengelola Master Data, Course, Class, Transaction, hingga Event.",
      code: `graph TB
    subgraph "MASTER DATA"
        A[Master Data] --> B[Course Type<br/>Tipe Program: Bootcamp, MBKM, dll]
        A --> C[Difficulty Type<br/>Level: Beginner, Intermediate, Advanced]
        A --> D[Class Type<br/>Format: Online, Offline, Hybrid]
        A --> E[Module Type<br/>Jenis: Material, Assignment, Quiz, Sandbox]
        A --> F[Category<br/>Kategori Course]
        A --> G[Partner Type<br/>Jenis Mitra: Company, University]
        A --> H[Access Group<br/>Role: Admin, Tutor, Manager]
        A --> I[Access Master<br/>Permission: course_manage, user_create, dll]
    end

    subgraph "COURSE MANAGEMENT"
        J[Course<br/>Template Program] --> K[Course Module<br/>Parent Module<br/>Template Materi]
        K --> L[Course Module Child<br/>Sub-Module<br/>Detail Materi]
        J --> M[Course Category<br/>Tagging Kategori]
        J --> N[Course Package<br/>Bundling Course]
    end

    subgraph "CLASS MANAGEMENT"
        O[Course Class<br/>Batch/Kelas<br/>Instance dari Course] --> P[Course Class Module<br/>Assign Module ke Kelas<br/>dengan Bobot & Tanggal]
        P --> Q[Course Class Module Child<br/>Sub-Module di Kelas<br/>dengan Schedule]
        O --> R[Course Class Member<br/>Enrollment Siswa]
        O --> S[Schedule<br/>Jadwal Pertemuan]
    end

    subgraph "LEARNING ACTIVITIES"
        Q --> T[Course Journal<br/>Refleksi/Komentar Siswa<br/>Thread Comment]
        Q --> U[Course Class Member Grading<br/>Submission & Penilaian<br/>File, Code, Grade]
        Q --> V[Attendance<br/>Kehadiran Siswa]
    end

    subgraph "TRANSACTION"
        W[Order<br/>Pembelian Course] --> X[Order Confirmation<br/>Konfirmasi Pembayaran]
        Y[Voucher<br/>Diskon/Promo Code] --> W
        Z[Redeem Code<br/>Akses Gratis ke Course] --> W
    end

    subgraph "USER & ACCESS"
        AA[User<br/>Admin, Tutor, Member] --> AB[Access Group<br/>Role Assignment]
        AB --> AC[Access Group Detail<br/>Permission Mapping]
        AC --> I
    end

    subgraph "CONTENT MANAGEMENT"
        AD[Blog<br/>Artikel/News] --> AE[Blog Tag<br/>Kategori Blog]
        AF[Page<br/>Landing Page Content] --> AG[Carousel<br/>Slider/Banner]
        AH[Testimonial<br/>Ulasan Siswa] --> AF
    end

    subgraph "EVENT & PARTNERSHIP"
        AI[Event<br/>Acara/Workshop] --> AJ[Event Attendance<br/>Peserta Event]
        AI --> AK[Event Certificate<br/>Sertifikat Event]
        AL[Partnership<br/>Kerjasama] --> AM[Partner<br/>Mitra: Company/University]
    end

    subgraph "SURVEY & ASSESSMENT"
        AN[Survey<br/>Evaluasi/Kuis] --> AO[Survey Result<br/>Hasil Survey<br/>Jawaban & Score]
    end

    J -.-|Create Instance| O
    K -.-|Copy Template| P
    L -.-|Copy Template| Q
    AA -.-|Enroll| R
    AA -.-|Submit| U
    AA -.-|Write| T
    AA -.-|Answer| AN`
    },
    {
      title: "Detailed Course Structure",
      description: "Hierarki data dari Template Course, Modul, hingga Instance Kelas dan Aktivitas Siswa.",
      code: `graph LR
    subgraph "LEVEL 1: MASTER - Course Template"
        A1[Course<br/>📚 Program Utama<br/>Fungsi: Template program yang bisa<br/>digunakan berkali-kali<br/>Field: name, slug, price, type, difficulty]
    end

    subgraph "LEVEL 2: MODULE TEMPLATE"
        B1[Course Module Parent<br/>📖 Modul Utama<br/>Fungsi: Template konten pembelajaran<br/>Level: 1<br/>Type: Material/Assignment/Quiz]
        B2[Course Module Child<br/>📄 Sub-Modul<br/>Fungsi: Detail materi di dalam parent<br/>Level: 2+<br/>Priority: Urutan tampil]
        A1 -->|hasMany| B1
        B1 -->|hasMany| B2
    end

    subgraph "LEVEL 3: CLASS INSTANCE"
        C1[Course Class<br/>🏫 Batch/Kelas<br/>Fungsi: Instance Course dengan<br/>jadwal & siswa spesifik<br/>Field: batch, start_date, end_date, quota]
        A1 -->|hasMany<br/>Create Instance| C1
    end

    subgraph "LEVEL 4: MODULE IN CLASS"
        D1[Course Class Module<br/>📝 Modul di Kelas<br/>Fungsi: Assign template module<br/>ke kelas dengan jadwal<br/>Field: start_date, end_date, percentage]
        D2[Course Class Module Child<br/>📋 Sub-Modul di Kelas<br/>Fungsi: Instance child module<br/>dengan schedule spesifik]
        C1 -->|hasMany| D1
        B1 -.->|Copy Template| D1
        D1 -->|hasMany| D2
        B2 -.->|Copy Template| D2
    end

    subgraph "LEVEL 5: STUDENT ACTIVITIES"
        E1[Course Class Member<br/>👤 Enrollment<br/>Status: Active/Completed/Dropped]
        E2[Course Class Member Grading<br/>📊 Submission & Grade<br/>Field: file, code, grade, comment]
        E3[Course Journal<br/>📔 Refleksi/Komentar<br/>Thread: Parent + Reply]
        E4[Attendance<br/>✅ Kehadiran]
        C1 -->|hasMany| E1
        D2 -->|hasMany| E2
        D2 -->|hasMany| E3
        C1 -->|hasMany| E4
        E1 -.->|Submit| E2
        E1 -.->|Write| E3
        E1 -.->|Attend| E4
    end`
    },
    {
      title: "Access Control Flow (RBAC)",
      description: "Alur validasi peran (Role-Based Access Control) pengguna melewati middleware keamanan.",
      code: `graph TD
    A[User Login] --> B{Check Authentication}
    B -->|Success| C[Get User AccessGroup]
    C --> D[Get AccessGroup Permissions<br/>via AccessGroupDetail]
    D --> E[Check Permission Middleware]
    E --> F{Course Manage?}
    F -->|Yes| G[Access Course CRUD]
    F -->|No| H[Redirect: No Authority]
    E --> I{Course Module Manage?}
    I -->|Yes| J[Access Module CRUD]
    E --> K{Course Class Manage?}
    K -->|Yes| L[Access Class Management]
    E --> M{Journal Manage?}
    M -->|Yes| N[Access Journal/Reflection]`
    },
    {
      title: "CRUD Operations & Data Flow",
      description: "Siklus Create, Read (dengan AJAX DataTables), Update, dan Delete operations.",
      code: `flowchart TD
    subgraph "CREATE OPERATION"
        A1[Admin/Tutor<br/>Buka Form Create] --> A2[Isi Form Field]
        A2 --> A3[Submit POST Request]
        A3 --> A4[Validation]
        A4 -->|Valid| A5[Save to Database]
        A4 -->|Invalid| A6[Return Error]
        A5 --> A7[Redirect with Success Message]
    end

    subgraph "READ OPERATION"
        B1[User Akses Route] --> B2[Controller Get Data]
        B2 --> B3[Query Database<br/>with Relationships]
        B3 --> B4[Return View/JSON]
        B4 --> B5{DataTables?}
        B5 -->|Yes| B6[AJAX Call for Data]
        B5 -->|No| B7[Render View with Data]
        B6 --> B8[Return JSON DataTables]
    end

    subgraph "UPDATE OPERATION"
        C1[User Buka Form Edit] --> C2[Pre-fill Existing Data]
        C2 --> C3[User Modify Fields]
        C3 --> C4[Submit POST Request]
        C4 --> C5[Validation]
        C5 -->|Valid| C6[Update Database]
        C5 -->|Invalid| C7[Return Error]
        C6 --> C8[Update updated_id & updated_at]
        C8 --> C9[Redirect with Success]
    end

    subgraph "DELETE OPERATION"
        D1[User Click Delete] --> D2[Confirmation Modal]
        D2 -->|Confirm| D3[POST/DELETE Request]
        D2 -->|Cancel| D4[Cancel Action]
        D3 --> D5{Soft Delete?}
        D5 -->|Yes| D6[Update status = 0]
        D5 -->|No| D7[Hard Delete Record]
        D6 --> D8[Success Message]
        D7 --> D8
    end`
    }
  ],
  links: [
    { label: "LMS Live", url: "https://maxy.academy/", icon: "Globe", color: "bg-emerald-100 text-emerald-600" },
    { label: "CMS Login", url: "https://cms.maxy.academy/login", icon: "Server", color: "bg-indigo-100 text-indigo-600" }
  ]
};
