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

];

export const categories = ["All", "Training", "Development", "AI & Data"];
