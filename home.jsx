import React, { useState } from 'react';
import {
  Code,
  Users,
  Brain,
  Shield,
  Database,
  Layout,
  CheckCircle,
  Clock,
  CircleDashed,
  Filter,
  ChevronRight,
  Terminal,
  Server,
  X,
  Calendar,
  Link as LinkIcon,
  Award,
  Globe,
  FileText
} from 'lucide-react';

// --- DATA STRUKTUR (Master Timeline Data) ---
const masterTimelineData = [
  { date: "5 Jan", title: "Project Kickoff", category: "Development", desc: "Start LMS Bina Karya & AITF Revamp" },
  { date: "12 Jan", title: "SMKN 64 Batch 1", category: "Training", desc: "Kelas Industri Fullstack Started" },
  { date: "16 Jan", title: "Ethical Hacking", category: "Training", desc: "Security Training Session" },
  { date: "25 Jan", title: "Release Bina Karya", category: "Development", desc: "Final Delivery LMS System" },
  { date: "31 Jan", title: "Major Launch", category: "Milestone", desc: "Maxy LMS v2 & AITF New Web" },
];

const januaryData = [
  {
    id: 1,
    title: "Kelas Industri SMKN 64",
    category: "Training",
    status: "Completed",
    icon: <Users className="w-6 h-6" />,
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
      { label: "Materi Notion", url: "https://www.notion.so/andytoro/20260128-SMKN-Murid-2f64b243e152805da29ce102f9385190?source=copy_link", icon: <FileText className="w-5 h-5" />, color: "bg-gray-100 text-gray-800" },
      { label: "Quiz Git", url: "https://git-master-mauve.vercel.app/", icon: <Terminal className="w-5 h-5" />, color: "bg-orange-100 text-orange-600" },
      { label: "Quiz UI/UX", url: "http://belajaruiux.vercel.app/", icon: <Layout className="w-5 h-5" />, color: "bg-purple-100 text-purple-600" },
      { label: "Quiz Frontend", url: "https://frontend-devstar.vercel.app/", icon: <Code className="w-5 h-5" />, color: "bg-blue-100 text-blue-600" },
      { label: "Quiz Backend", url: "https://backend-laravel-peach.vercel.app/", icon: <Database className="w-5 h-5" />, color: "bg-red-100 text-red-600" }
    ]
  },
  {
    id: 2,
    title: "Training Ethical Hacking 1",
    category: "Training",
    status: "Completed",
    icon: <Shield className="w-6 h-6" />,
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
      { label: "Katalog Materi", url: "https://www.notion.so/andytoro/Maxy-Product-Catalogue-1eb4b243e15280f4bf0cd47ec1f42cf4?p=2f54b243e15280ccbe95dbde1a55dfc5&pm=s", icon: <FileText className="w-5 h-5" />, color: "bg-gray-100 text-gray-800" },
      { label: "Web Modul", url: "https://ethical-hacking-lilac.vercel.app/", icon: <Globe className="w-5 h-5" />, color: "bg-indigo-100 text-indigo-600" }
    ]
  },
  {
    id: 10,
    title: "LMS & CMS Maxy",
    category: "Development",
    status: "Ongoing",
    icon: <Server className="w-6 h-6" />,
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
      { label: "LMS Live", url: "https://maxy.academy/", icon: <Globe className="w-5 h-5" />, color: "bg-emerald-100 text-emerald-600" },
      { label: "CMS Login", url: "https://cms.maxy.academy/login", icon: <Server className="w-5 h-5" />, color: "bg-indigo-100 text-indigo-600" }
    ]
  },
  {
    id: 3,
    title: "Website AITF",
    category: "Development",
    status: "Completed",
    icon: <Layout className="w-6 h-6" />,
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
      { label: "aitalent.id", url: "https://aitalent.id/home/", icon: <Globe className="w-5 h-5" />, color: "bg-purple-100 text-purple-600" }
    ]
  },
  {
    id: 4,
    title: "LMS & CMS Bina Karya",
    category: "Development",
    status: "Completed",
    icon: <Server className="w-6 h-6" />,
    description: "Sistem manajemen pembelajaran terintegrasi untuk Bimbingan Konseling yang mencakup LMS, CMS, dan pelaporan siswa.",
    details: ["Learning Management System", "Content Management System", "Student Reporting"],
    timeline: [
      { date: "Jan 05", event: "Requirement Gathering" },
      { date: "Jan 25", event: "Final Delivery" }
    ],
    links: [
      { label: "Preview", url: "#", icon: <Globe className="w-5 h-5" />, color: "bg-blue-100 text-blue-600" }
    ]
  },
  {
    id: 5,
    title: "Data Scraping Chatbot",
    category: "AI & Data",
    status: "Completed",
    icon: <Database className="w-6 h-6" />,
    description: "Pipeline scraping dan pembersihan data dari FAQ Maxy serta Data Sales untuk kebutuhan dataset chatbot.",
    details: ["Target: FAQ Maxy", "Target: Data Sales", "Cleaning & Formatting"],
    timeline: [
      { date: "Phase 1", event: "Source Identification" },
      { date: "Phase 2", event: "Scraper Development" },
      { date: "Phase 3", event: "Data Cleaning Pipeline" }
    ],
    links: [
      { label: "Dataset", url: "#", icon: <Database className="w-5 h-5" />, color: "bg-yellow-100 text-yellow-700" }
    ]
  },
  {
    id: 6,
    title: "Chatbot RAG Advanced",
    category: "AI & Data",
    status: "Completed",
    icon: <Brain className="w-6 h-6" />,
    description: "Pengembangan Chatbot AI tingkat lanjut melalui riset komparatif (Fine-tuning vs RAG vs MCP) dan implementasi teknik chunking hierarkis.",
    details: [
      "Research: Fine-tuning vs RAG Comparison",
      "Benchmarking: RAG vs MCP NotebookLM & Open Claw",
      "Implementation: Layout-Aware Hierarchical Chunking"
    ],
    timeline: [
      { date: "Phase 1", event: "Research & Paper Review" },
      { date: "Phase 2", event: "Studi Komparasi: Fine-tuning vs RAG" },
      { date: "Phase 3", event: "Benchmarking: RAG vs MCP NotebookLM & Open Claw" },
      { date: "Phase 4", event: "Impl: Layout-Aware Hierarchical Chunking" }
    ],
    links: [
      { label: "Demo AI", url: "https://maxy-rag-sales-layout-aware-hierarchical-section-level-chunkin.streamlit.app/", icon: <Brain className="w-5 h-5" />, color: "bg-indigo-100 text-indigo-600" }
    ]
  },
  {
    id: 7,
    title: "HR: Online Assessment",
    category: "AI & Data",
    status: "Completed",
    icon: <Users className="w-6 h-6" />,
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
      { label: "App Link", url: "https://maxy-assessment.vercel.app/", icon: <Globe className="w-5 h-5" />, color: "bg-pink-100 text-pink-600" }
    ]
  },
  {
    id: 8,
    title: "HR: Internal Automation",
    category: "HR Project",
    status: "Planning",
    icon: <Clock className="w-6 h-6" />,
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
    icon: <CircleDashed className="w-6 h-6" />,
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

// --- COMPONENTS ---

const StatusBadge = ({ status }) => {
  const styles = {
    Completed: "bg-emerald-100 text-emerald-700 border-emerald-200",
    Ongoing: "bg-amber-100 text-amber-700 border-amber-200",
    Planning: "bg-blue-100 text-blue-700 border-blue-200"
  };

  const icons = {
    Completed: <CheckCircle className="w-3 h-3 mr-1" />,
    Ongoing: <Clock className="w-3 h-3 mr-1" />,
    Planning: <CircleDashed className="w-3 h-3 mr-1" />
  };

  return (
    <span className={`flex items-center px-3 py-1 rounded-full text-xs font-bold border ${styles[status]}`}>
      {icons[status]}
      {status}
    </span>
  );
};

// Modal Component untuk Detail Task
const ProjectDetailModal = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">

        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gray-50/50">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-xl shadow-sm ${item.category === "HR Project" ? "bg-pink-50 text-pink-600" :
                item.category === "AI & Data" ? "bg-cyan-50 text-cyan-600" :
                  item.category === "Training" ? "bg-orange-50 text-orange-600" :
                    "bg-indigo-50 text-indigo-600"
              }`}>
              {item.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{item.title}</h2>
              <p className="text-sm text-gray-500 font-medium">{item.category} Division</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <StatusBadge status={item.status} />
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Modal Body - Scrollable */}
        <div className="overflow-y-auto p-0 flex flex-col md:flex-row h-full">

          {/* Left Column: Details & Images */}
          <div className="flex-1 p-8 border-r border-gray-100">
            <div className="mb-8">
              {/* Image Logic: Render Image if available, else render Gradient Placeholder */}
              {/* Image Logic: Render Gallery if images array exists, else Render Single Image or Placeholder */}
              {item.images && item.images.length > 0 ? (
                <div className="mb-6 group">
                  <div className="flex overflow-x-auto gap-3 pb-4 snap-x">
                    {item.images.map((img, idx) => (
                      <div key={idx} className="flex-none w-full max-w-[90%] aspect-video bg-gray-100 rounded-xl overflow-hidden border border-gray-200 shadow-sm relative snap-center">
                        <img
                          src={img}
                          alt={`${item.title} - ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/50 backdrop-blur-sm rounded text-xs text-white font-medium">
                          {idx + 1} / {item.images.length}
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-center text-xs text-gray-400 font-medium flex items-center justify-center gap-2">
                    <ChevronRight className="w-3 h-3 rotate-180" />
                    Geser untuk melihat dokumentasi lengkap
                    <ChevronRight className="w-3 h-3" />
                  </p>
                </div>
              ) : item.image ? (
                <div className="w-full h-56 bg-gray-100 rounded-xl overflow-hidden mb-6 border border-gray-200 shadow-sm relative group">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <span className="text-white text-xs font-medium bg-black/30 px-2 py-1 rounded backdrop-blur-sm">Project Gallery</span>
                  </div>
                </div>
              ) : (
                <div className="w-full h-48 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl border border-indigo-100 flex items-center justify-center mb-6 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-grid-slate-200 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]"></div>
                  <div className="text-center z-10">
                    <Layout className="w-12 h-12 text-indigo-200 mx-auto mb-2" />
                    <span className="text-sm text-indigo-400 font-medium">No Image Available</span>
                  </div>
                </div>
              )}

              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                <FileText className="w-4 h-4 mr-2 text-indigo-500" />
                Description
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {item.description}
              </p>

              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                <CheckCircle className="w-4 h-4 mr-2 text-indigo-500" />
                Key Deliverables
              </h3>
              <ul className="space-y-3">
                {item.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start bg-gray-50 p-3 rounded-lg border border-gray-100">
                    <ChevronRight className="w-4 h-4 text-indigo-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700 font-medium">{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Timeline & Perks */}
          <div className="w-full md:w-80 bg-gray-50/50 p-8 flex flex-col gap-8">

            {/* Timeline Section */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                Timeline
              </h3>
              <div className="space-y-0 relative">
                {/* Vertical Line */}
                <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-gray-200"></div>

                {item.timeline && item.timeline.length > 0 ? (
                  item.timeline.map((t, idx) => (
                    <div key={idx} className="relative pl-6 pb-6 last:pb-0 group">
                      <div className="absolute left-0 top-1.5 w-3.5 h-3.5 bg-white border-2 border-indigo-500 rounded-full group-hover:bg-indigo-500 transition-colors z-10"></div>
                      <p className="text-xs font-bold text-indigo-600 mb-0.5">{t.date}</p>
                      <p className="text-sm text-gray-700 font-medium">{t.event}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-400 italic pl-4">Timeline belum tersedia.</p>
                )}
              </div>
            </div>

            {/* Perks / Links Section */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center">
                <Award className="w-4 h-4 mr-2" />
                Resources & Links
              </h3>
              <div className="flex flex-wrap gap-3">
                {item.links && item.links.length > 0 ? (
                  item.links.map((link, idx) => (
                    <a
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-2 pr-4 pl-2 py-2 rounded-full border border-gray-200/50 shadow-sm hover:shadow-md transition-all cursor-pointer hover:-translate-y-0.5 ${link.color || 'bg-white'}`}
                    >
                      <div className="p-1 bg-white/50 rounded-full">
                        {link.icon || <LinkIcon className="w-4 h-4" />}
                      </div>
                      <span className="text-xs font-bold">{link.label}</span>
                    </a>
                  ))
                ) : (
                  <p className="text-sm text-gray-400 italic">Tidak ada link eksternal.</p>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default function ITJourneyDashboard() {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null); // State untuk Modal

  const categories = ["All", "Training", "Development", "AI & Data", "HR Project"];

  const filteredData = filter === "All"
    ? januaryData
    : januaryData.filter(item => item.category === filter);

  // Stats Calculation
  const stats = {
    total: januaryData.length,
    completed: januaryData.filter(i => i.status === "Completed").length,
    ongoing: januaryData.filter(i => i.status === "Ongoing").length,
    planning: januaryData.filter(i => i.status === "Planning").length,
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-indigo-200 selection:text-indigo-900">

      {/* Modal Overlay Render */}
      {selectedProject && (
        <ProjectDetailModal
          item={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* Header */}
      <header className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-indigo-600 p-2 rounded-lg shadow-sm">
              <Terminal className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              IT Team Journey
            </span>
          </div>
          <div className="text-sm text-gray-500 font-medium">
            Laporan Keseluruhan
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Progress & Innovation
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Rekapitulasi aktivitas tim IT secara keseluruhan. Klik pada kartu project untuk melihat detail lengkap, timeline, dan dokumen terkait.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-10">
            {[
              { label: "Total Tasks", value: stats.total, color: "text-gray-900" },
              { label: "Completed", value: stats.completed, color: "text-emerald-600" },
              { label: "Ongoing", value: stats.ongoing, color: "text-amber-600" },
              { label: "Planning", value: stats.planning, color: "text-blue-600" },
            ].map((stat, idx) => (
              <div key={idx} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* --- Master Timeline Section --- */}
        <div className="max-w-5xl mx-auto mb-20 px-4">
          <div className="text-center mb-10">
            <span className="text-indigo-600 font-bold text-xs uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full">Roadmap</span>
            <h2 className="text-2xl font-bold text-gray-900 mt-3 flex items-center justify-center gap-2">
              <Calendar className="w-6 h-6 text-indigo-600" />
              Overall Timeline
            </h2>
          </div>

          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-[18px] left-0 w-full h-0.5 bg-gray-200 rounded-full"></div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {masterTimelineData.map((item, idx) => (
                <div key={idx} className="relative z-10 flex flex-col items-center text-center group">
                  {/* Timeline Node (Desktop) */}
                  <div className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white border-4 border-indigo-50 shadow-md mb-4 group-hover:scale-110 group-hover:border-indigo-100 transition-all duration-300 ring-1 ring-gray-100">
                    <div className="w-3 h-3 bg-indigo-600 rounded-full"></div>
                  </div>

                  {/* Content Card */}
                  <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-indigo-200 transition-all w-full relative overflow-hidden group-hover:-translate-y-1">
                    <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-indigo-600 uppercase">{item.date}</span>
                      <span className="text-[10px] font-medium text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100">{item.category}</span>
                    </div>
                    <h3 className="text-sm font-bold text-gray-900 mb-1 leading-tight text-left">{item.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed text-left">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === cat
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 ring-2 ring-indigo-500 ring-offset-2 ring-offset-gray-50"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:text-gray-900 hover:border-gray-300"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedProject(item)} // Membuka Modal
              className="group relative bg-white rounded-2xl p-6 border border-gray-200 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-100/50 transition-all duration-300 cursor-pointer overflow-hidden hover:-translate-y-1"
            >
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-indigo-50 rounded-full blur-2xl group-hover:bg-indigo-100 transition-all"></div>

              {/* Header Card */}
              <div className="flex justify-between items-start mb-4 relative z-10">
                <div className={`p-3 rounded-lg ${item.category === "HR Project" ? "bg-pink-50 text-pink-600" :
                    item.category === "AI & Data" ? "bg-cyan-50 text-cyan-600" :
                      item.category === "Training" ? "bg-orange-50 text-orange-600" :
                        "bg-indigo-50 text-indigo-600"
                  }`}>
                  {item.icon}
                </div>
                <StatusBadge status={item.status} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {item.description}
              </p>

              {/* Footer Card Info */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                <div className="flex -space-x-2">
                  {/* Fake Avatars to show team involvement */}
                  {[1, 2].map(i => (
                    <div key={i} className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white"></div>
                  ))}
                </div>
                <span className="text-xs font-semibold text-indigo-600 flex items-center group-hover:underline">
                  Lihat Detail <ChevronRight className="w-3 h-3 ml-1" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredData.length === 0 && (
          <div className="text-center py-20">
            <Filter className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900">No items found</h3>
            <p className="text-gray-500">Try changing the category filter.</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8 text-center text-gray-500 text-sm">
        <p>&copy; 2026 IT Journey Team. All Progress Tracked.</p>
      </footer>
    </div>
  );
}