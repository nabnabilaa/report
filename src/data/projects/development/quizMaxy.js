export const quizMaxy = {
  id: 12,
  title: "Maxy Learning Platform (Consolidated)",
  category: "Development",
  status: "Completed",
  icon: "MonitorPlay",
  description: "Platform pembelajaran interaktif terpadu (consolidated) yang menggabungkan 6 modul kursus edukasi (Backend, Ethical Hacking, Frontend, Git, UML, UI/UX) ke dalam satu aplikasi Next.js tunggal.",
  details: [
    "Konsolidasi: Menggabungkan 6 aplikasi terpisah menjadi satu monorepo Next.js 16 (App Router)",
    "Teknologi Utama: React 19, Tailwind CSS v4, Framer Motion, pnpm",
    "Fitur Interaktif: Drag-and-drop Builder (UML & Frontend), Terminal Simulator (Git & Ethical Hacking)",
    "UI/UX Khusus: Custom Design System (globals.css) dengan 8 animasi unik dan tema dinamis",
    "Modularitas: Pola arsitektur konsisten per modul (page, layout, components, data, hooks, types)"
  ],
  timeline: [
    { date: "Phase 1", event: "Setup Monorepo Next.js 16 & Base Design System" },
    { date: "Phase 2", event: "Migrasi & Integrasi Modul Backend Laravel & Frontend" },
    { date: "Phase 3", event: "Development Interactive Engine (Git Terminal & UML Builder)" },
    { date: "Phase 4", event: "Development Ethical Hacking (Dark Theme) & UI/UX Mastery (41 Visuals)" },
    { date: "Phase 5", event: "Finalisasi Routing, State Management (Zustand), & Deployment" }
  ],
  diagrams: [
    {
      title: "Arsitektur Sistem (Consolidated)",
      description: "Hubungan antara halaman Dashboard utama dengan 6 modul pembelajaran independen.",
      code: `graph TB
    subgraph "Maxy Learning Platform"
        DASH["🏠 Dashboard<br/>(app/page.tsx)"]

        DASH --> BL["📦 Backend Laravel<br/>/backend-laravel"]
        DASH --> EH["🛡️ Ethical Hacking<br/>/ethical-hacking"]
        DASH --> FE["💻 Frontend Dev<br/>/frontend"]
        DASH --> GM["🔀 Git Master<br/>/git-master"]
        DASH --> UML["📐 UML Mastery<br/>/uml-mastery"]
        DASH --> UIUX["🎨 UI/UX Mastery<br/>/ui-ux-mastery"]
    end

    subgraph "Shared Layer"
        DS["🎨 Design System<br/>(globals.css)"]
        TW["Tailwind Config"]
        LAYOUT["Root Layout<br/>(layout.tsx)"]
    end

    LAYOUT --> DASH
    DS --> LAYOUT
    TW --> DS`
    },
    {
      title: "Routing Diagram (Next.js App Router)",
      description: "Struktur navigasi direktori berbasis file-system dari App Router Next.js.",
      code: `graph LR
    ROOT["/"] --> BL["/backend-laravel"]
    ROOT --> EH["/ethical-hacking"]
    ROOT --> FE["/frontend"]
    ROOT --> GM["/git-master"]
    ROOT --> UML["/uml-mastery"]
    ROOT --> UIUX["/ui-ux-mastery"]

    BL --> BL_LEARN["/learn"]
    BL --> BL_QUIZ["/quiz"]
    BL --> BL_BUILD["/builder"]
    BL --> BL_DEMO["/demo"]
    BL_LEARN --> BL_LEARN_ID["/learn/[id]"]

    EH --> EH_MOD["/modules/[id]"]`
    },
    {
      title: "Alur Data Keseluruhan",
      description: "Bagaimana aliran data statis TypeScript didistribusikan ke setiap modul kursus.",
      code: `graph TB
    subgraph "Client Browser"
        USER["👤 User"]
    end

    subgraph "Next.js App Router"
        ROOT_LAYOUT["RootLayout<br/>(Font + CSS)"]

        subgraph "Dashboard"
            HOME["Home Page<br/>6 Course Cards"]
        end

        subgraph "Modul Courses"
            BL["Backend Laravel<br/>4 sub-fitur"]
            EH["Ethical Hacking<br/>13 modul + tools"]
            FE["Frontend Dev<br/>4-phase state machine"]
            GM["Git Master<br/>Game engine + terminal"]
            UML["UML Mastery<br/>Visual builder"]
            UIUX["UI/UX Mastery<br/>41 visual components"]
        end

        subgraph "Data Layer"
            STATIC["Static Data Files<br/>(TypeScript objects)"]
        end

        subgraph "Design System"
            GCSS["globals.css<br/>Brand tokens + animations"]
            TWCFG["tailwind.config.ts<br/>Custom colors + keyframes"]
        end
    end

    USER --> ROOT_LAYOUT
    ROOT_LAYOUT --> HOME
    HOME --> BL & EH & FE & GM & UML & UIUX
    BL & EH & FE & GM & UML & UIUX --> STATIC
    GCSS --> ROOT_LAYOUT
    TWCFG --> GCSS`
    },
    {
      title: "Pola Arsitektur per Modul",
      description: "Standarisasi struktur folder di setiap modul untuk skalabilitas tinggi.",
      code: `graph TB
    subgraph "Pattern: Setiap Modul"
        PAGE["page.tsx<br/>(Entry point)"]
        LAYOUT["layout.tsx<br/>(Sub-layout)"]
        COMP["components/<br/>(UI Components)"]
        DATA["data/<br/>(Static content)"]
        HOOKS["hooks/<br/>(State logic)"]
        TYPES["types/<br/>(TypeScript interfaces)"]
        CSS["globals.css<br/>(Module-specific styles)"]
    end

    LAYOUT --> PAGE
    PAGE --> COMP
    PAGE --> HOOKS
    COMP --> DATA
    HOOKS --> DATA
    COMP --> TYPES
    CSS --> LAYOUT`
    },
    {
      title: "Alur Frontend Development Mode",
      description: "State Machine 4 tahap pembelajaran di modul Frontend.",
      code: `graph LR
    INTRO["📚 Intro Mode<br/>(Slide-based learning)"] -->|Selesai| QUIZ["❓ Quiz Mode<br/>(Assessment)"]
    QUIZ -->|Lulus| WORK["🔧 Workshop Mode<br/>(Hands-on exercises)"]
    WORK -->|Selesai| BUILD["🏗️ Builder Mode<br/>(Portfolio creator)"]`
    },
    {
      title: "Alur Git Master Engine",
      description: "Navigasi modul Git yang dilengkapi Simulator Terminal.",
      code: `graph TD
    NAV["Tab Navigation"] --> MATERI["📖 Materi Tab<br/>(MateriView)"]
    NAV --> GAME["🎮 Game Tab<br/>(Terminal Training)"]
    NAV --> QUIZ["❓ Quiz Tab<br/>(Git Quiz)"]

    GAME --> VF["VisualFlow<br/>(Git graph visual)"]
    GAME --> GC["GameCard<br/>(Terminal + Quiz UI)"]
    GAME --> SP["SidePanel<br/>(Repo/File/Branch status)"]`
    },
    {
      title: "Alur UML Mastery Drag & Drop",
      description: "Peta pembelajaran UML yang berujung pada kanvas Drag-and-drop Visual Builder.",
      code: `graph LR
    MATERI["📖 Materi<br/>(LearningScreen)"] -->|Complete| QUIZ["❓ Quiz<br/>(QuizScreen)"]
    QUIZ -->|Complete| CASE["📋 Case Study<br/>(KnowledgeScreen)"]
    CASE --> VMENU["🎨 Visual Menu<br/>(VisualMenuScreen)"]
    VMENU -->|Select scenario| VBUILD["🔧 Visual Builder<br/>(Drag-and-drop)"]`
    }
  ],
  links: []
};
