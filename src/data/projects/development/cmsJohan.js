export const cmsJohan = {
  id: 14,
  title: "CMS & Backend v2 (Nabila Johan)",
  category: "Development",
  status: "Completed",
  icon: "GitCommit",
  description: "Laporan komprehensif kontribusi Git oleh Nabila Johan (johankevin2202) pada repositori laravel-maxy-backendv2. Mencakup pengembangan arsitektur inti backend Laravel 12 dan fitur-fitur kompleks CMS.",
  details: [
    "Infrastruktur: Migrasi full framework ke Laravel 12 beserta dependensi vendor dan modul",
    "API Development: Pengembangan REST API untuk fitur Survey UMKM dan Website Builder",
    "Internationalization (i18n): Dukungan sistem Bilingual (Indonesia/English) untuk Modul Event & Blog",
    "Event Management: Ekspor CSV, integrasi kalender, auto email reminder via Laravel Scheduler",
    "User Analytics: Dashboard performa dengan perhitungan progress rate dan ekspor data (Laravel Excel)",
    "Bug Fixes: Resolusi masalah CDN, PDF Embed, material LMS, dan rute API"
  ],
  timeline: [
    { date: "Jan 2026", event: "Migrasi Laravel 12, konfigurasi Kernel, & pembaruan composer.json" },
    { date: "Feb 2026", event: "Pembuatan API Survey UMKM & fitur Website Builder" },
    { date: "Mar 2026", event: "Implementasi sistem Event Bilingual & Auto Email Reminder" },
    { date: "Apr 2026", event: "Rilis fitur User Analytics Dashboard & perbaikan LMS Embed" }
  ],
  diagrams: [
    {
      title: "Arsitektur Perubahan Fitur Utama",
      description: "Peta evolusi fitur backend dari bulan Januari hingga April 2026 yang dikembangkan oleh Johan.",
      code: `graph TB
    subgraph "🔧 Januari 2026 - Infrastructure"
        L12["Laravel 12 Upgrade"]
        L12 --> COMP["composer.json"]
        L12 --> KERN["Http/Kernel.php"]
        L12 --> MOD["config/modules.php"]
    end

    subgraph "📋 Februari 2026 - API Features"
        SURVEY["Survey UMKM API"]
        SURVEY --> USC["UserSurveyController"]
        SURVEY --> USM["UserSurvey Model"]
        SURVEY --> USRM["UserSurveyResult Model"]
        
        WEB["Website Builder API"]
        WEB --> UWC["UserWebsiteController"]
        WEB --> UWM["UserWebsite Model"]
        
        MERGE["Survey Clone + Exam Attempts"]
        MERGE --> MSC["MSurveyController"]
        MERGE --> CMC["CourseModuleController"]
    end

    subgraph "🌍 Maret 2026 - Content & Events"
        BILINGUAL["Bilingual Support"]
        BILINGUAL --> BLOG_BI["Blog Bilingual"]
        BILINGUAL --> EVT_BI["Event Bilingual"]
        
        EVENT["Event Enhancement"]
        EVENT --> CSV["Export CSV"]
        EVENT --> CAL["Calendar"]
        EVENT --> REMIND["Email Reminder"]
        EVENT --> VERIFY["Verification UI"]
        EVENT --> REQ["Requirements CRUD"]
        
        REMIND --> SEND_CMD["SendEventReminders Command"]
        REMIND --> MAIL["EventReminderMail"]
        REMIND --> EMAIL_VIEW["email_reminder.blade.php"]
    end

    subgraph "📊 April 2026 - Analytics"
        ANALYTICS["User Analytics"]
        ANALYTICS --> UCC["UserCourseController"]
        ANALYTICS --> UAE["UserActivityExport"]
        ANALYTICS --> IDX["index.blade.php"]
        ANALYTICS --> DET["detail.blade.php"]
        
        FIX["LMS Fixes"]
        FIX --> CDN["CDNController"]
        FIX --> PDF["PDF & Image Embed"]
        FIX --> MAT["Material Not Found"]
    end

    style L12 fill:#4A90D9,color:#fff
    style SURVEY fill:#7B68EE,color:#fff
    style WEB fill:#7B68EE,color:#fff
    style BILINGUAL fill:#2ECC71,color:#fff
    style EVENT fill:#E67E22,color:#fff
    style ANALYTICS fill:#E74C3C,color:#fff
    style FIX fill:#F39C12,color:#fff`
    },
    {
      title: "Hubungan Controller, Model, dan View",
      description: "Pola interaksi desain arsitektur MVC (Model-View-Controller) untuk modul-modul yang dibuat.",
      code: `graph LR
    subgraph "Controllers"
        EC["EventController"]
        BC["BlogController"]
        USVC["UserSurveyController<br/>(API)"]
        UWBC["UserWebsiteController<br/>(API)"]
        UCC["UserCourseController"]
        CDNC["CDNController"]
        MSVC["MSurveyController"]
        CMOC["CourseModuleController"]
    end

    subgraph "Models"
        EV["Event"]
        ER["EventRequirement"]
        MB["MBlog"]
        US["UserSurvey"]
        USR["UserSurveyResult"]
        UW["UserWebsite"]
        MS["MSurvey"]
        SR["SurveyResult"]
    end

    subgraph "Views"
        EV_V["event/*.blade.php"]
        BL_V["blog/*.blade.php"]
        UC_V["user_course/*.blade.php"]
        SV_V["m_survey/*.blade.php"]
        CM_V["course_module/*.blade.php"]
        EM_V["emails/event_reminder.blade.php"]
    end

    subgraph "Routes"
        WR["routes/web.php"]
        AR["routes/api.php"]
    end

    EC --> EV & ER
    EC --> EV_V & EM_V
    BC --> MB --> BL_V
    USVC --> US & USR
    UWBC --> UW
    UCC --> UC_V
    MSVC --> MS & SR --> SV_V
    CMOC --> CM_V
    
    WR --> EC & BC & UCC
    AR --> USVC & UWBC

    style EC fill:#E67E22,color:#fff
    style UCC fill:#E74C3C,color:#fff
    style USVC fill:#7B68EE,color:#fff
    style UWBC fill:#7B68EE,color:#fff`
    },
    {
      title: "Timeline Kontribusi Nabila Johan",
      description: "Gantt chart yang merepresentasikan waktu pengerjaan 25 commit penting.",
      code: `gantt
    title Timeline Kontribusi Nabila Johan (johankevin2202)
    dateFormat YYYY-MM-DD
    axisFormat %d %b

    section Januari 2026
    Laravel 12 Upgrade        :done, jan1, 2026-01-27, 2d

    section Februari 2026
    Merge Survey + Exam       :done, feb1, 2026-02-04, 1d
    Survey UMKM API           :done, feb2, 2026-02-26, 1d
    Website Builder API       :done, feb3, 2026-02-26, 1d
    Fix Web Build Error       :done, feb4, 2026-02-26, 1d

    section Maret 2026
    Fix API Route File        :done, mar1, 2026-03-11, 2d
    Server Testing            :done, mar2, 2026-03-12, 1d
    Event CSV Export           :done, mar3, 2026-03-26, 1d
    Event Bilingual            :done, mar4, 2026-03-27, 1d
    Blog Bilingual             :done, mar5, 2026-03-30, 1d
    Event Flow + Calendar      :done, mar6, 2026-03-31, 1d

    section April 2026
    User Analytics Feature     :done, apr1, 2026-04-12, 2d
    LMS Fix (PDF/Material)     :done, apr2, 2026-04-13, 1d
    Analytics Filter           :done, apr3, 2026-04-13, 1d`
    }
  ],
  links: [
    { label: "LMS Live", url: "https://maxy.academy/", icon: "Globe", color: "bg-emerald-100 text-emerald-600" },
    { label: "CMS Login", url: "https://cms.maxy.academy/login", icon: "Server", color: "bg-indigo-100 text-indigo-600" }
  ]
};
