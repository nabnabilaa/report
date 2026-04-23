export const lmsJohan = {
  id: 15,
  title: "Micro-SaaS & LMS Tooling (Johan)",
  category: "Development",
  status: "Completed",
  icon: "Wrench",
  description: "Pengembangan infrastruktur mikro dan tooling pada LMS oleh Johan (johankevin2202). Berfokus pada integrasi SaaS Website Builder (GrapesJS), Dynamic Survey Creator (SurveyJS), Smart Media Embed Parser, dan Event Filter Matrix.",
  details: [
    "SaaS Website Builder (GrapesJS): Kustomisasi UI premium (blur header, loading screen) dan AJAX auto-save JSON No-Refresh ke Laravel backend",
    "Dynamic Survey Creator (SurveyJS): Pembuat kuesioner dinamis tanpa batas kolom dengan injeksi logika auto-save sebagai JSON Blob",
    "Smart Media Embed Parser: Parsing cerdas file materi via PHP Blade (PDF via iframe, Gambar via tag, Word/PPT di-bypass ke Google Docs Viewer)",
    "Event Filter Matrix: Algoritma kontroler presisi untuk filtering status acara (Ongoing, Upcoming, Recent) dengan perhitungan Carbon Server Time"
  ],
  timeline: [
    { date: "Phase 1", event: "Setup & Customization Web Builder GrapesJS + Backend JSON Storage" },
    { date: "Phase 2", event: "Hacking SurveyJS UI/UX & Payload NoSQL-in-SQL" },
    { date: "Phase 3", event: "Development Smart Media Embed (PDF/Docx/PPTX Renderer)" },
    { date: "Phase 4", event: "Implementasi Matrix Event Time Filtering & Cross-checking" }
  ],
  diagrams: [
    {
      title: "Smart Media Embed Parser (Document Viewer)",
      description: "Logika rendering materi dinamis berdasarkan pathinfo extension di dalam Blade.",
      code: `flowchart TD
    A["Siswa Klik Materi"] --> B{"Apakah ada berkas terlampir?"}
    B -- Tidak --> C["Munculkan label 'Tidak Ada Materi'"]
    B -- Ya --> D["Jalankan pathinfo() di Blade"]
    
    D --> E{"Apa Ekstensi Filenya?"}
    
    E -- "isPdf (.pdf)" --> F["Suntik IFrame PDF Reader Native"]
    E -- "isImage (.jpg/.png)" --> G["Render tag img dgn shadow box"]
    E -- "isOfficeViewable (.ppt/.doc)" --> H["Inject berkas mentah ke URL Google Docs Viewer"]
    E -- "Lainnya (.zip)" --> I["Generate Tombol Download (FontAwesome Ikon)"]
    
    F --> Z["Tampilkan langsung ke Layar LMS"]
    G --> Z
    H --> Z
    I --> Z`
    },
    {
      title: "Algoritma Event Filter Matrix",
      description: "Logika controller yang membedah dan memfilter waktu Carbon saat memuat halaman Event.",
      code: `flowchart LR
    subgraph EventController.php
        REQ["Halaman Event Dibuka"] --> T["Validasi Waktu: Carbon::now()"]
        T --> DB[("(Database Acara)")]
        
        DB --> F1{"Filter: Ongoing"}
        F1 --> |"Mulai di antara<br/>now - 30m s/d now + 30m"| O["Ongoing Events"]
        
        DB --> F2{"Filter: Upcoming"}
        F2 --> |"Mulai di masa depan<br/>(date_start > now)"| U["Upcoming Events"]
        
        DB --> F3{"Filter: Recent"}
        F3 --> |"Waktu selesai sudah lewat<br/>(date_end < now)"| R["Recent Events"]
        
        O --> J["Cross-check Tabel EventParticipant"]
        U --> J
        R --> J
    end
    
    J --> VIEW["Render Daftar Acara ke Blade"]`
    },
    {
      title: "Arsitektur GrapesJS Auto-Save (SaaS Builder)",
      description: "Sistem penyimpanan AJAX No-Refresh yang mengirim Payload DOM JSON setiap 3 langkah.",
      code: `sequenceDiagram
    participant User
    participant JavaScript (Browser)
    participant Laravel Backend API
    participant MySQL (JSON Column)

    Note over User, MySQL: Proses Pembuatan Landing Page
    User->>JavaScript (Browser): Drag elemen 'Countdown' ke layar
    User->>JavaScript (Browser): Ubah warna elemen (Aksi ke-2)
    User->>JavaScript (Browser): Tambahkan Teks (Aksi ke-3)
    
    Note right of JavaScript (Browser): Listener aktif karena stepsBeforeSave = 3
    JavaScript (Browser)->>JavaScript (Browser): Serialize DOM Tree HTML & CSS menjadi JSON
    
    JavaScript (Browser)->>Laravel Backend API: AJAX PUT Request (JSON Payload)
    Laravel Backend API->>MySQL (JSON Column): UPDATE kolom layout_json
    MySQL (JSON Column)-->>Laravel Backend API: Transaksi Sukses
    Laravel Backend API-->>JavaScript (Browser): Respons HTTP 200 (OK)`
    }
  ],
  links: []
};
