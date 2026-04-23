export const vero = {
  id: 11,
  title: "Vero AI — Omnichannel Agent Platform (Nabila)",
  category: "AI & Data",
  status: "Completed",
  icon: "Brain",
  description: "Platform SaaS (Software as a Service) untuk membuat dan mengelola chatbot AI multi-industri (Hotel, Restaurant, Retail, Real Estate). Dilengkapi dengan Speech Recognition, Leaflet Interactive Map, Groq LLaMA 3.3, dan Gemini Vision.",
  details: [
    "Multi-Agent & i18n: Agent AI dengan persona khusus & sistem Bilingual (ID/EN)",
    "Omnichannel: Dukungan Text Chat, Voice Call (Speech-to-Text), dan Embeddable Widget",
    "Interactive Maps: Integrasi Leaflet Map, GPS Routing (OSRM), dan POI Search (Nominatim)",
    "Knowledge Base: Upload PDF/TXT/URL atau Web Scraping (BFS Crawl) untuk Ingest Knowledge",
    "Smart Cache & Analytics: Cache respons MD5 24 jam untuk token saving & Dashboard monitoring",
    "Image Recognition: Kirim foto dan otomatis dianalisis menggunakan Gemini Vision API"
  ],
  timeline: [
    { date: "Phase 1", event: "Setup Next.js 15, Database MySQL, & Auth Guard" },
    { date: "Phase 2", event: "Development Groq Chat Engine & Smart Caching" },
    { date: "Phase 3", event: "Integrasi Leaflet Map, Routing, dan Web Scraper" },
    { date: "Phase 4", event: "Voice Recognition, Gemini Vision, & Embeddable Widget" },
    { date: "Phase 5", event: "Penetration Testing & Production Deployment" }
  ],
  diagrams: [
    {
      title: "Arsitektur Sistem",
      description: "Arsitektur client-server Next.js dengan API Handlers dan External AI Services.",
      code: `graph TB
    subgraph "Client Layer"
        A["🖥️ Admin Panel<br/>(Next.js Pages)"]
        B["💬 Bot Page<br/>(Public Chatbot)"]
        C["📱 Widget.js<br/>(Embeddable iframe)"]
    end

    subgraph "API Layer (Next.js Route Handlers)"
        D["/api/auth"]
        E["/api/chat"]
        F["/api/agents"]
        G["/api/knowledge"]
        H["/api/general-knowledge"]
        I["/api/analytics"]
        J["/api/complaints"]
        K["/api/bot/[id]"]
        L["/api/ratings"]
        M["/api/scrape-maps"]
        N["/api/unanswered"]
        O["/api/cron/refresh-viral"]
        P["/api/ai/generate"]
        Q["/api/conversations"]
        R["/api/general-info"]
        S["/api/places"]
        T["/api/analytics/tokens"]
    end

    subgraph "AI Services (External)"
        U["🧠 Groq API<br/>LLaMA 3.3 70B"]
        V["👁️ Gemini Vision<br/>(Image Analysis)"]
    end

    subgraph "Data Layer"
        W[("🗄️ MySQL<br/>Database")]
        X["🌐 Nominatim<br/>Geocoding"]
        Y["🗺️ OSRM<br/>Routing"]
        Z["📡 Overpass API<br/>POI Search"]
    end

    A --> D & F & G & H & I & J & L & R & P
    B --> E & K & M & S
    C -->|iframe| B

    E --> U & V
    P --> U
    O --> U
    H -->|Scraper| W

    E & F & G & H & I & J & K & L & N & Q & R --> W
    B --> X & Y & Z

    style U fill:#ff6b35,color:#fff
    style V fill:#4285f4,color:#fff
    style W fill:#336791,color:#fff`
    },
    {
      title: "Chat Flow (Alur Percakapan)",
      description: "Proses kompleks saat user berinteraksi, melibatkan caching, context injection, dan AI processing.",
      code: `sequenceDiagram
    actor User
    participant Bot as 💬 Bot Page
    participant API as /api/chat
    participant Cache as Response Cache
    participant Groq as 🧠 Groq LLaMA
    participant Gemini as 👁️ Gemini Vision
    participant DB as 🗄️ MySQL

    User->>Bot: Kirim pesan / foto
    Bot->>API: POST { agentId, message, imageBase64? }
    
    API->>DB: Get agent config
    API->>DB: Get/Create conversation
    API->>DB: Save user message
    
    API->>Cache: Check MD5 hash (TTL 24h)
    
    alt Cache HIT
        Cache-->>API: Cached response
        API->>DB: hit_count++
    else Cache MISS
        API->>DB: Get knowledge_sources (ranked by relevance)
        API->>DB: Get general_knowledge_sources (ranked)
        API->>DB: Get business info
        
        Note over API: Build System Prompt:<br/>Agent persona + Knowledge + Rules
        
        alt Has Image
            API->>Gemini: Send image + prompt
            Gemini-->>API: Vision response
        else Text Only
            API->>Groq: Send chat history + prompt
            Groq-->>API: Text response
        end
        
        alt Contains "()" marker
            Note over API: 🔴 Knowledge Gap Detected
            API->>DB: Insert unanswered_query
        else Normal response
            API->>Cache: Save to cache
        end
    end
    
    alt Response starts with "[COMPLAINT]"
        Note over API: 🚨 Complaint Detected
        API->>DB: Update conversation.is_complaint = 1
    end
    
    API->>DB: Save model message + log tokens
    API-->>Bot: { response, isComplaint, fromCache }
    
    alt isComplaint
        Bot->>User: Show complaint form
    end
    
    alt Message contains map keywords
        Bot->>User: Show interactive map
    end`
    },
    {
      title: "Knowledge Ingestion Flow",
      description: "Mekanisme admin memberi AI pengetahuan baru lewat file upload atau web scraping.",
      code: `flowchart TD
    A["Admin menambah Knowledge"] --> B{Tipe Input?}
    
    B -->|📝 Paste Text| C["Simpan langsung ke DB"]
    B -->|📁 Upload File| D["File Parser"]
    B -->|🔗 URL| E{Crawl Mode?}
    
    D -->|PDF| F["pdf-parse → extract text"]
    D -->|TXT/CSV/MD| G["Buffer.toString(UTF-8)"]
    F --> C
    G --> C
    
    E -->|📄 Single Page| H["Cheerio scrape 1 halaman"]
    E -->|🌐 Full Site| I["BFS Crawl max 20 pages"]
    
    H --> J["Clean HTML → Markdown"]
    I --> K["Crawl internal links"]
    K --> J
    J --> C
    
    C --> L[("general_knowledge_sources")]
    
    L --> M["Response Cache di-clear"]
    M --> N["✅ Knowledge siap dipakai AI"]`
    },
    {
      title: "Map Interaction Flow",
      description: "Integrasi Leaflet Map untuk mencari tempat dan rute langsung di dalam chatbot.",
      code: `flowchart TD
    A["User minta peta / lokasi"] --> B["Bot deteksi keyword map"]
    B --> C["Render InteractiveMap component"]
    
    C --> D["Determine Business Center"]
    D --> D1{extra_data.lat/lon?}
    D1 -->|Yes| D2["✅ Pakai GPS dari Settings"]
    D1 -->|No| D3{maps_link has coords?}
    D3 -->|Yes| D4["✅ Parse dari URL"]
    D3 -->|No| D5["Geocode via Nominatim"]
    
    D2 & D4 & D5 --> E["Init Leaflet Map"]
    
    E --> F["Get User Location (GPS)"]
    E --> G["Search POI via Nominatim/Overpass"]
    
    G --> H["Add markers + popups"]
    H --> I["User bisa: Search, Route, Zoom, Expand"]
    
    I --> J{Route Request?}
    J -->|Yes| K["OSRM Routing Engine"]
    K --> L["Show route line + distance"]`
    },
    {
      title: "Database Entity Relationship (ERD)",
      description: "Struktur dari 12 tabel MySQL utama yang menyokong platform Vero.",
      code: `erDiagram
    admins ||--o{ agents : "has"
    admins ||--o| general_info : "has"
    admins ||--o{ general_knowledge_sources : "has"
    admins ||--o{ token_logs : "logs"
    admins ||--o{ unanswered_queries : "tracks"
    
    agents ||--o{ knowledge_sources : "has"
    agents ||--o{ conversations : "has"
    agents ||--o{ conversation_ratings : "receives"
    agents ||--o{ response_cache : "caches"
    agents ||--o{ complaints : "receives"
    
    conversations ||--o{ messages : "contains"
    conversations ||--o{ complaints : "triggers"

    admins {
        varchar id PK
        varchar email UK
    }

    general_info {
        varchar id PK
        varchar business_name
        text extra_data
    }

    agents {
        varchar id PK
        varchar name
        varchar role
        int token_usage
    }

    knowledge_sources {
        varchar id PK
        varchar type
        longtext content
    }

    conversations {
        varchar id PK
        varchar session_type
        tinyint is_complaint
    }

    messages {
        varchar id PK
        varchar role
        longtext content
    }

    complaints {
        varchar id PK
        text summary
        varchar status
    }

    response_cache {
        varchar id PK
        varchar question_hash
        longtext response
    }`
    },
    {
      title: "Full System Overview",
      description: "Gambaran menyeluruh Omni-channel dari End-user hingga Storage Layer.",
      code: `graph LR
    subgraph "👤 End User"
        EU1["Website Visitor"]
        EU2["Mobile User"]
    end

    subgraph "🔌 Entry Points"
        W["Widget.js<br/>(Embedded)"]
        D["Direct URL<br/>/bot/{id}"]
    end

    subgraph "💬 Chatbot Interface"
        BOT["Bot Page"]
        CHAT["Text Chat"]
        VOICE["Voice Call"]
        MAP["Interactive Map"]
        IMG["Image Upload"]
        COMP["Complaint Form"]
        RATE["Rating Popup"]
    end

    subgraph "🛠️ Admin Panel"
        DASH["Dashboard"]
        AGT["Agent Manager"]
        KB["Knowledge Base"]
        ANA["Analytics"]
        CMP["Complaint Mgmt"]
        GAP["Knowledge Gaps"]
        SET["Settings"]
    end

    subgraph "⚙️ Backend"
        API["18 API Routes"]
        CACHE["Response Cache"]
        SCRAPE["Web Scraper"]
    end

    subgraph "🧠 AI"
        GROQ["Groq LLaMA 3.3"]
        GEM["Gemini Vision"]
    end

    subgraph "🗄️ Storage"
        DB[("MySQL<br/>12 Tables")]
    end

    EU1 --> W --> BOT
    EU2 --> D --> BOT
    BOT --> CHAT & VOICE & MAP & IMG & COMP & RATE

    CHAT --> API
    VOICE --> API
    IMG --> API
    COMP --> API
    RATE --> API

    DASH & AGT & KB & ANA & CMP & GAP & SET --> API

    API --> CACHE
    API --> GROQ & GEM
    API --> DB
    KB --> SCRAPE --> DB

    style GROQ fill:#ff6b35,color:#fff
    style GEM fill:#4285f4,color:#fff
    style DB fill:#336791,color:#fff
    style BOT fill:#6366f1,color:#fff`
    }
  ],
  links: []
};
