export const lmsGamifikasi = {
  id: 13,
  title: "LMS Gamifikasi (By Nabila)",
  category: "Development",
  status: "Completed",
  icon: "Award",
  description: "Learning Management System full-stack monorepo berbasis Laravel 12 + React (Vite) yang dikembangkan oleh Nabila. Terintegrasi dengan fitur gamifikasi tingkat lanjut, video conference WebRTC, sistem sertifikasi AI-powered, dan dukungan multi-bahasa (ID/EN).",
  details: [
    "Gamifikasi Leveling: Sistem XP, Badge Achievement, dan Misi Harian (Daily Missions)",
    "Video Conference: Standalone Meeting Server dengan Fastify, Socket.IO, dan WebRTC",
    "Arsitektur Monorepo: Laravel Backend (REST API), React Frontend (SPA), Meeting Server, dan Nemesis",
    "Aiven Database & Vercel: Menggunakan Aiven Cloud MySQL dengan deploy Vercel Serverless PHP",
    "AI & Payment Integration: Xendit Payment Gateway, Gemini AI Certificate Feedback, dan Piston Sandbox Code",
    "Security & Auth: Laravel Sanctum, Two-Factor Authentication (TOTP), dan RBAC (Admin, Instructor, Learner)"
  ],
  timeline: [
    { date: "Phase 1", event: "Setup Laravel 12 & React SPA (Vite) Architecture" },
    { date: "Phase 2", event: "Development Core LMS & Role-Based Access Control" },
    { date: "Phase 3", event: "Integrasi Gamifikasi (XP, Badge, Daily Missions)" },
    { date: "Phase 4", event: "Development WebRTC Meeting Server (Fastify + Socket.IO)" },
    { date: "Phase 5", event: "Cloud Deployment ke Vercel Serverless & Aiven MySQL" }
  ],
  diagrams: [
    {
      title: "Arsitektur Sistem LMS Monorepo",
      description: "Hubungan antar layer dari React Frontend, Laravel API Backend, hingga Meeting Server.",
      code: `graph TB
    subgraph Client["🖥️ Client Layer"]
        Browser["Browser / Mobile"]
    end

    subgraph Frontend["⚛️ Frontend — React SPA"]
        Vite["Vite Dev Server"]
        Router["React Router v6"]
        Context["UserContext"]
        RQ["TanStack React Query"]
        i18n["i18next (ID/EN)"]
        Pages["Pages & Components"]
    end

    subgraph Backend["🔧 Backend — Laravel 12"]
        Sanctum["Sanctum Auth"]
        Controllers["20 Controllers"]
        Models["26 Eloquent Models"]
        Services["Services Layer"]
        Migrations["38 Migrations"]
    end

    subgraph Database["🗄️ Database"]
        MySQL["MySQL (Aiven Cloud)"]
    end

    subgraph MeetingServer["📹 Meeting Server"]
        Fastify["Fastify + Socket.IO"]
        WebRTC["WebRTC Signaling"]
        Puppeteer["Puppeteer Recorder"]
    end

    subgraph External["🌐 External Services"]
        Xendit["Xendit Payment"]
        Gemini["Gemini AI"]
        Piston["Piston Code Exec"]
    end

    Browser --> Vite
    Vite --> Router --> Pages
    Pages --> Context
    Pages --> RQ
    RQ --> |"Axios HTTP"| Sanctum
    Sanctum --> Controllers
    Controllers --> Models
    Controllers --> Services
    Models --> MySQL
    Services --> Gemini
    Services --> Xendit
    Controllers --> |"Proxy"| Piston
    Browser --> |"Socket.IO"| Fastify
    Fastify --> WebRTC
    Fastify --> Puppeteer`
    },
    {
      title: "Database Entity Relationship (ERD)",
      description: "Struktur database kompleks yang mengatur Users, Courses, Content, dan Engine Gamifikasi.",
      code: `erDiagram
    USERS {
        int id PK
        string name
        enum role "admin|instructor|learner"
        int xp_points
        int level_id FK
    }

    LEVELS {
        int id PK
        string name
        int min_xp
    }

    COURSES {
        int id PK
        json title "translatable"
        int instructor_id FK
        bool is_premium
        decimal price
    }

    MODULES {
        int id PK
        int course_id FK
    }

    CONTENTS {
        int id PK
        int module_id FK
        string type "video|text|quiz|code"
    }

    COURSE_ENROLLMENTS {
        int id PK
        int user_id FK
        int course_id FK
        int progress_percent
    }

    USER_CONTENT_PROGRESS {
        int id PK
        int user_id FK
        int content_id FK
        bool completed
    }

    CERTIFICATES {
        int id PK
        int student_id FK
        string credential_id
    }

    ACHIEVEMENTS {
        int id PK
        json title
        int xp_reward
    }

    USER_ACHIEVEMENTS {
        int id PK
        int user_id FK
        int achievement_id FK
    }

    DAILY_MISSIONS {
        int id PK
        int xp_reward
    }

    USERS ||--o{ COURSE_ENROLLMENTS : "enrolls"
    USERS ||--o{ USER_CONTENT_PROGRESS : "tracks"
    USERS ||--o{ USER_ACHIEVEMENTS : "earns"
    USERS }o--|| LEVELS : "belongs to"
    COURSES ||--o{ MODULES : "contains"
    COURSES ||--o{ COURSE_ENROLLMENTS : "has"
    COURSES ||--o{ CERTIFICATES : "issues"
    MODULES ||--o{ CONTENTS : "contains"
    CONTENTS ||--o{ USER_CONTENT_PROGRESS : "tracked by"
    ACHIEVEMENTS ||--o{ USER_ACHIEVEMENTS : "granted to"`
    },
    {
      title: "Flow Autentikasi dengan 2FA",
      description: "Mekanisme login yang aman menggunakan Laravel Sanctum Token dan OTP.",
      code: `sequenceDiagram
    participant U as User
    participant FE as React Frontend
    participant API as Laravel API
    participant DB as MySQL

    U->>FE: Login (email, password)
    FE->>API: POST /api/auth/login
    API->>DB: Validate credentials
    alt 2FA Enabled
        API-->>FE: { two_factor: true }
        FE->>U: Show 2FA input
        U->>FE: Enter OTP code
        FE->>API: POST /api/auth/login (with OTP)
    end
    API-->>FE: { token: "bearer_token", user: {...} }
    FE->>FE: Store token in localStorage
    FE->>API: GET /api/auth/me (with Bearer token)
    API-->>FE: User data + role
    FE->>FE: Redirect based on role
    Note over FE: admin → /admin
    Note over FE: instructor → /instructor/dashboard
    Note over FE: learner → /`
    },
    {
      title: "Flow Enrollment & Belajar",
      description: "Alur seorang siswa saat mendaftar kursus gratis atau premium hingga selesai.",
      code: `flowchart TD
    A["👨‍🎓 Learner Login"] --> B["Dashboard"]
    B --> C["Browse Courses"]
    C --> D{"Course Premium?"}
    D -->|Free| E["Enroll Langsung"]
    D -->|Premium| F["Input Coupon / Bayar via Xendit"]
    F --> G{"Payment Valid?"}
    G -->|Yes| E
    G -->|No| C
    E --> H["Masuk Course Detail"]
    H --> I["Buka Module & Content"]
    I --> J{"Tipe Content?"}
    J -->|Video| K["Video Player"]
    J -->|Text/Article| L["Rich Text Reader"]
    J -->|Quiz| M["Interactive Quiz"]
    J -->|Code| N["Code Sandbox (Piston)"]
    K & L & M & N --> O["Mark Complete → +XP"]
    O --> P["Progress Updated"]
    P --> Q{"All Content Done?"}
    Q -->|Yes| R["Course Completed ✅"]
    R --> S["Achievement Scan"]
    S --> T["Badge Unlocked 🏆"]
    R --> U["Certificate Generated"]
    Q -->|No| I`
    },
    {
      title: "Flow Gamifikasi Engine",
      description: "Logika otomatis sistem mendeteksi level-up dan kelulusan misi harian dari XP yang terkumpul.",
      code: `flowchart LR
    A["User Action"] --> B["Gain XP"]
    B --> C["syncLevel()"]
    C --> D{"Level Up?"}
    D -->|Yes| E["🔔 Level Up Notification"]
    D -->|No| F["Continue"]
    B --> G["scanAchievements()"]
    G --> H{"Badge Criteria Met?"}
    H -->|Yes| I["🏆 Achievement Unlocked"]
    H -->|No| F
    
    subgraph Missions["Daily Missions"]
        J["Complete Lesson"] --> K["Update Mission Progress"]
        K --> L{"Target Met?"}
        L -->|Yes| M["Mission Reward +XP"]
    end`
    },
    {
      title: "Meeting Server WebRTC Architecture",
      description: "Proses signaling real-time dan koneksi peer-to-peer menggunakan Socket.IO.",
      code: `sequenceDiagram
    participant H as Host
    participant S as Meeting Server
    participant P as Participant

    H->>S: create-room (name, userId)
    S-->>H: roomId
    H->>S: join-room (roomId, userId, "host")
    P->>S: check-host-status (roomId)
    S-->>P: hasHost: true
    P->>S: join-room (roomId, userId, "participant")
    S-->>H: user-connected (participantId)
    S-->>P: existing-participants [host]

    Note over H,P: WebRTC Peer Connection
    H->>S: offer (SDP, toUserId)
    S-->>P: offer (SDP, fromUserId)
    P->>S: answer (SDP, toUserId)
    S-->>H: answer (SDP, fromUserId)
    H->>S: ice-candidate
    S-->>P: ice-candidate

    Note over H,P: In-Meeting Features
    P->>S: toggle-hand (true)
    S-->>H: hand-update (userId, true)
    P->>S: send-reaction ("👏")
    S-->>H: reaction-received
    H->>S: toggle-whiteboard (true)
    S-->>P: whiteboard-updated`
    },
    {
      title: "Deployment Architecture",
      description: "Infrastruktur cloud yang memanfaatkan Serverless Functions untuk performa tanpa batas.",
      code: `flowchart TB
    subgraph Vercel_BE["Vercel — Backend"]
        SL["serverless.php"]
        LP["Laravel PHP Runtime"]
        SL --> LP
    end

    subgraph Vercel_FE["Vercel — Frontend"]
        VB["Vite Build (SPA)"]
    end

    subgraph Aiven["Aiven Cloud"]
        DB["MySQL Database"]
    end

    subgraph Docker["Docker (Alternative)"]
        DF["Dockerfile"]
        PA["php artisan serve :10000"]
    end

    User["🌐 User"] --> Vercel_FE
    Vercel_FE --> |"API calls"| Vercel_BE
    Vercel_BE --> Aiven
    User -.-> Docker
    Docker --> Aiven`
    }
  ],
  links: []
};
