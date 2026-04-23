// --- IMAGE IMPORTS ---
import hr1 from '../image/HR Online Assessment/Screenshot 2026-02-10 114325.png';
import hr2 from '../image/HR Online Assessment/Screenshot 2026-02-10 114342.png';
import hr3 from '../image/HR Online Assessment/Screenshot 2026-02-10 114401.png';
import hr4 from '../image/HR Online Assessment/Screenshot 2026-02-10 114420.png';
import hr5 from '../image/HR Online Assessment/Screenshot 2026-02-10 114444.png';
import hr6 from '../image/HR Online Assessment/Screenshot 2026-02-10 114501.png';
import hr7 from '../image/HR Online Assessment/Screenshot 2026-02-10 114559.png';
import hr8 from '../image/HR Online Assessment/screencapture-maxy-assessment-vercel-app-dashboard-2026-02-10-11_43_01.png';
import hr9 from '../image/HR Online Assessment/screencapture-maxy-assessment-vercel-app-login-2026-02-10-11_42_24.png';
import hr10 from '../image/HR Online Assessment/screencapture-maxy-assessment-vercel-app-register-2026-02-10-11_42_33.png';

// --- MASTER TIMELINE DATA ---
export const masterTimelineData = [
  { date: "5 Jan", title: "Project Kickoff", category: "Development", desc: "Start LMS Bina Karya & AITF Revamp" },
  { date: "12 Jan", title: "SMKN 64 Batch 1", category: "Training", desc: "Kelas Industri Fullstack Started" },
  { date: "16 Jan", title: "Ethical Hacking", category: "Training", desc: "Security Training Session" },
  { date: "25 Jan", title: "Release Bina Karya", category: "Development", desc: "Final Delivery LMS System" },
  { date: "31 Jan", title: "Major Launch", category: "Milestone", desc: "Maxy LMS v2 & AITF New Web" },
];

// --- JANUARY PROJECT DATA ---
export const januaryData = [
  {
    id: 1,
    title: "Kelas Industri SMKN 64",
    category: "Training",
    status: "Completed",
    icon: "Users",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1000",
    description: "Pelatihan intensif Fullstack Development (Git, UI/UX, React, Node.js) dengan metode 20% materi, 30% demo, dan 50% praktek.",
    details: [
      "Materi: Version Control (Git & GitHub)",
      "Materi: UI/UX Design (Figma)",
      "Materi: Frontend (React) & Backend (Node.js)",
      "Output: Quiz interaktif untuk setiap modul"
    ],
    timeline: [
      { date: "9-11 Jan", event: "Persiapan Materi & Modul Ajar" },
      { date: "12 Jan", event: "Day 1: Version Control (Git & GitHub)" },
      { date: "13 Jan", event: "Day 2: UI/UX Design Sprint" },
      { date: "14 Jan", event: "Day 3: Frontend Development" },
      { date: "15 Jan", event: "Day 4: Backend & Final Evaluation" }
    ],
    links: [
      { label: "Materi Notion", url: "https://www.notion.so/andytoro/20260128-SMKN-Murid-2f64b243e152805da29ce102f9385190?source=copy_link", icon: "FileText", color: "bg-gray-100 text-gray-800" },
      { label: "Quiz Git", url: "https://git-master-mauve.vercel.app/", icon: "Terminal", color: "bg-orange-100 text-orange-600" },
      { label: "Quiz UI/UX", url: "http://belajaruiux.vercel.app/", icon: "Layout", color: "bg-purple-100 text-purple-600" },
      { label: "Quiz Frontend", url: "https://frontend-devstar.vercel.app/", icon: "Code", color: "bg-blue-100 text-blue-600" },
      { label: "Quiz Backend", url: "https://backend-laravel-peach.vercel.app/", icon: "Database", color: "bg-red-100 text-red-600" }
    ]
  },
  {
    id: 2,
    title: "Training Ethical Hacking 1",
    category: "Training",
    status: "Completed",
    icon: "Shield",
    description: "Pelatihan keamanan siber mencakup fundamental, network reconnaissance, web penetration testing, dan pelaporan kerentanan.",
    details: [
      "Fundamentals, Environment Setup & Network Reconnaissance",
      "Web Application Penetration Testing",
      "Penetration, Performance Analysis Tools & Reporting"
    ],
    timeline: [
      { date: "16 Jan", event: "Fundamentals & Network Recon" },
      { date: "17 Jan", event: "Web Application Pentesting" },
      { date: "19 Jan", event: "Analysis Tools & Reporting" }
    ],
    links: [
      { label: "Katalog Materi", url: "https://www.notion.so/andytoro/Maxy-Product-Catalogue-1eb4b243e15280f4bf0cd47ec1f42cf4?p=2f54b243e15280ccbe95dbde1a55dfc5&pm=s", icon: "FileText", color: "bg-gray-100 text-gray-800" },
      { label: "Web Modul", url: "https://ethical-hacking-lilac.vercel.app/", icon: "Globe", color: "bg-indigo-100 text-indigo-600" }
    ]
  },
  {
    id: 10,
    title: "LMS & CMS Maxy",
    category: "Development",
    status: "Ongoing",
    icon: "Server",
    description: "Optimasi platform untuk menampung 10K user, meningkatkan engagement hingga 80%, dan memastikan 98% ketepatan waktu evaluasi mentor.",
    details: [
      "Infra: Upgrade Laravel 12 & Scalable Architecture (Completed)",
      "Engagement: Fitur Exam & Dashboard (Completed)",
      "Engagement: Gamification System (Planning)",
      "AI Features: Job Matching & Chatbot (Ongoing)",
      "Mentor Tools: Pengembangan Alur Evaluasi Baru (Planning)"
    ],
    timeline: [
      { date: "Jan", event: "Upgrade Laravel 12 & Architecture Refactor" },
      { date: "Jan", event: "Release Exam & Dashboard Features" },
      { date: "Next", event: "AI Implementation & Gamification" }
    ],
    links: [
      { label: "LMS Live", url: "https://maxy.academy/", icon: "Globe", color: "bg-emerald-100 text-emerald-600" },
      { label: "CMS Login", url: "https://cms.maxy.academy/login", icon: "Server", color: "bg-indigo-100 text-indigo-600" }
    ]
  },
  {
    id: 3,
    title: "Website AITF",
    category: "Development",
    status: "Completed",
    icon: "Layout",
    description: "Transformasi major sistem dari hardcode menjadi dinamis berbasis CMS, serta perbaikan UI/UX dengan tampilan hero modern dan fitur bilingual.",
    details: [
      "Migrasi Sistem: Hardcode ke CMS Dinamis",
      "UI/UX: Redesign Hero Modern & Perbaikan Tampilan",
      "Fitur: Dukungan Bilingual (Indo/Eng)",
      "Security: Penetration & Security Testing"
    ],
    timeline: [
      { date: "Nov-Jan", event: "Migrasi Backend Hardcode ke CMS" },
      { date: "Jan W2", event: "Redesign Hero & UI Modern" },
      { date: "Jan W3", event: "Integrasi Fitur Bilingual" },
      { date: "Jan W4", event: "Security Testing & Final Launch" }
    ],
    links: [
      { label: "aitalent.id", url: "https://aitalent.id/home/", icon: "Globe", color: "bg-purple-100 text-purple-600" }
    ]
  },
  {
    id: 4,
    title: "LMS & CMS Bina Karya",
    category: "Development",
    status: "Completed",
    icon: "Server",
    description: "Sistem manajemen pembelajaran terintegrasi untuk Bimbingan Konseling yang mencakup LMS, CMS, dan pelaporan siswa.",
    details: ["Learning Management System", "Content Management System", "Student Reporting"],
    timeline: [
      { date: "Jan 05", event: "Requirement Gathering" },
      { date: "Jan 25", event: "Final Delivery" }
    ],
    links: [
      { label: "Preview", url: "#", icon: "Globe", color: "bg-blue-100 text-blue-600" }
    ]
  },

  {
    id: 6,
    title: "Chatbot RAG Advanced",
    category: "AI & Data",
    status: "Completed",
    icon: "Brain",
    description: "Pipeline end-to-end: Research dataset dari Notion (Kurikulum & Silabus), Web Scraping data Bootcamp Maxy (Playwright), Cleaning & Formatting JSON, hingga Implementasi RAG Advanced dengan Layout-Aware Hierarchical Chunking dan Deployment Streamlit.",
    details: [
      "Data Collection: Notion (Curriculum/Syllabus) & Web Scraping (Maxy Bootcamp w/ Playwright)",
      "Data Prep: Cleaning & Formatting to JSON structure",
      "Research: Fine-tuning vs RAG Comparison",
      "Benchmarking: RAG vs MCP NotebookLM & Open Claw",
      "Implementation: Layout-Aware Hierarchical Chunking",
      "Deployment: Streamlit"
    ],
    timeline: [
      { date: "Phase 1", event: "Data Gathering (Notion & Scraper)" },
      { date: "Phase 2", event: "Data Cleaning & JSON Formatting" },
      { date: "Phase 3", event: "Research (Fine-tuning vs RAG) & Benchmarking" },
      { date: "Phase 4", event: "Impl: Layout-Aware Hierarchical Chunking" },
      { date: "Phase 5", event: "Deployment to Streamlit" }
    ],
    links: [
      { label: "Demo AI", url: "https://maxy-rag-sales-layout-aware-hierarchical-section-level-chunkin.streamlit.app/", icon: "Brain", color: "bg-indigo-100 text-indigo-600" }
    ]
  },
  {
    id: 7,
    title: "HR: Online Assessment",
    category: "AI & Data",
    status: "Completed",
    icon: "Users",
    icon: "Users",
    images: [hr1, hr2, hr3, hr4, hr5, hr6, hr7, hr8, hr9, hr10],
    description: "Digitalisasi total proses psikotes kandidat dari manual/vendor pihak ke-3 menjadi platform internal terpusat. Mendukung role Admin untuk monitoring dan User untuk pengerjaan tes secara real-time.",
    details: [
      "Core: Auth System (Register/Login) & Role Management (Admin/User)",
      "User: Dashboard Hasil, Tes DISC Digital & Tes Kraepelin",
      "Admin: Dashboard Monitoring, Search & Filtering Data Kandidat",
      "Admin: Fitur Export Data Hasil Test ke CSV"
    ],
    timeline: [
      { date: "Phase 1", event: "Analisis Masalah: Manual & 3rd Party Cost" },
      { date: "Phase 2", event: "Development: Auth, DISC & Kraepelin Logic" },
      { date: "Phase 3", event: "Development: Admin Dashboard & Export CSV" },
      { date: "Final", event: "Deployment & User Acceptance Testing" }
    ],
    links: [
      { label: "App Link", url: "https://maxy-assessment.vercel.app/", icon: "Globe", color: "bg-pink-100 text-pink-600" }
    ]
  },
  {
    id: 8,
    title: "HR: Internal Automation",
    category: "HR Project",
    status: "Planning",
    icon: "Clock",
    description: "Otomatisasi alur kerja internal HR mencakup screening CV otomatis dan sistem pengaturan jadwal wawancara.",
    details: ["Auto Screening CV", "Pengaturan Jadwal Wawancara Otomatis"],
    timeline: [
      { date: "Feb", event: "Kickoff Meeting" },
      { date: "Mar", event: "MVP Development" }
    ],
    links: []
  },
  {
    id: 9,
    title: "HR: External Candidate",
    category: "HR Project",
    status: "Planning",
    icon: "CircleDashed",
    description: "Fitur cerdas untuk kandidat eksternal meliputi analisis kualitas CV, simulasi wawancara AI, dan job matching.",
    details: [
      "Cek Kualitas CV",
      "Simulasi Wawancara AI",
      "Job Matching System"
    ],
    timeline: [],
    links: []
  }
];

export const categories = ["All", "Training", "Development", "AI & Data"];
