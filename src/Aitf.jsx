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

// --- DATA STRUKTUR (Master Timeline Data AITF) ---
const masterTimelineData = [
  { date: "Nov-Jan", title: "CMS Migration", category: "Backend", desc: "Migrasi Backend Hardcode ke CMS Dinamis" },
  { date: "Jan W2", title: "UI/UX Redesign", category: "Frontend", desc: "Redesign Hero & UI Modern" },
  { date: "Jan W3", title: "Bilingual Feature", category: "Feature", desc: "Integrasi Fitur Bahasa (ID/EN)" },
  { date: "Jan W4", title: "Security & Testing", category: "Security", desc: "Penetration, Security Testing & Final Launch" },
];

const aitfData = [
  {
    id: 1,
    title: "Public Website & Landing Page",
    category: "Frontend",
    status: "Completed",
    icon: <Layout className="w-6 h-6" />,
    description: "Website Company Profile untuk AITF dengan 15+ halaman dinamis termasuk Hero, Batch Program, Mentor, Mitra, dan Showcase.",
    details: [
      "Landing Page dinamis dengan quotes, batch program, mentor",
      "Berita & Artikel dengan sistem Tag & Kategori",
      "Galeri Showcase Karya Peserta",
      "FAQ & Verifikasi Sertifikat Publik"
    ],
    timeline: [
      { date: "Jan W2", event: "Redesign UI/UX Hero Modern" },
      { date: "Jan", event: "Integrasi Halaman Dinamis dari Database" }
    ],
    links: [
      { label: "aitalent.id", url: "https://aitalent.id/home/", icon: <Globe className="w-5 h-5" />, color: "bg-purple-100 text-purple-600" }
    ]
  },
  {
    id: 2,
    title: "Admin CMS (33 Modul)",
    category: "Backend",
    status: "Completed",
    icon: <Server className="w-6 h-6" />,
    description: "Panel Content Management System komprehensif untuk mengelola seluruh konten website tanpa coding.",
    details: [
      "Event & Batch Management",
      "Manajemen News, FAQ, Showcase, Testimoni",
      "Konfigurasi Site (Navbar, Footer, Hero, Sections)",
      "User & Role Management"
    ],
    timeline: [
      { date: "Nov-Jan", event: "Migrasi dari arsitektur Hardcode ke CMS" },
      { date: "Jan", event: "Development & Testing 33 Modul Admin" }
    ],
    links: []
  },
  {
    id: 3,
    title: "Certificate Generator Engine",
    category: "System",
    status: "Completed",
    icon: <Award className="w-6 h-6" />,
    description: "Sistem pembuatan dan distribusi sertifikat digital otomatis untuk peserta event (mendukung format PDF/Image).",
    details: [
      "Bulk Generate dengan multi-method (DomPDF, Snappy, Browsershot)",
      "Import data peserta secara massal via Excel (.xlsx)",
      "Email Blast sertifikat langsung ke masing-masing peserta",
      "Download batch ZIP & halaman Verifikasi Publik (/verify)"
    ],
    timeline: [
      { date: "Jan", event: "Integrasi Library PDF & Image Processing" },
      { date: "Jan", event: "Testing Fitur Email Blast & Export Data" }
    ],
    links: []
  },
  {
    id: 4,
    title: "Bilingual System (ID/EN)",
    category: "Frontend",
    status: "Completed",
    icon: <Globe className="w-6 h-6" />,
    description: "Dukungan penuh dua bahasa (Indonesia & English) pada level database maupun antarmuka pengguna (UI).",
    details: [
      "Translation file JSON komprehensif (>23KB per bahasa)",
      "Kolom Database Bilingual (contoh: title_en, content_en)",
      "Middleware otomatis pendeteksi Locale preference user",
      "Eksekusi 13+ Script migrasi untuk kolom bilingual"
    ],
    timeline: [
      { date: "Jan W3", event: "Integrasi File JSON Translate" },
      { date: "Jan W3", event: "Update Database Schema untuk Bilingual" }
    ],
    links: []
  },
  {
    id: 5,
    title: "Security Hardening",
    category: "Security",
    status: "Completed",
    icon: <Shield className="w-6 h-6" />,
    description: "Implementasi multiple security layer untuk melindungi aplikasi dari eksploitasi dan serangan brute force.",
    details: [
      "Fake Login Page (/login mereturn 404), URL Admin asli dipisah",
      "Progressive Rate Limiting / Throttling System (4.1 KB logic)",
      "Proteksi dari XML/XXE Injection & Cloud Metadata Guard",
      "Sistem Security Logging otomatis untuk memantau aktivitas"
    ],
    timeline: [
      { date: "Jan W4", event: "Penetration & Security Vulnerability Testing" },
      { date: "Jan W4", event: "Implementasi Custom Security Middleware" }
    ],
    links: []
  },
  {
    id: 6,
    title: "Database & Hybrid Storage",
    category: "Backend",
    status: "Completed",
    icon: <Database className="w-6 h-6" />,
    description: "Strategi arsitektur penyimpanan data hybrid (MySQL + JSON) untuk fleksibilitas dan kecepatan load situs.",
    details: [
      "MySQL untuk manajemen data transaksional (News, Peserta, Mentors)",
      "JSON Config files untuk struktur data statis (Navbar, Kerangka)",
      "Optimalisasi relasi dan kueri menggunakan Eloquent ORM",
      "Total arsitektur: 41 Models dan 59 Migrations files"
    ],
    timeline: [
      { date: "Nov-Jan", event: "Database Design Architecture" },
      { date: "Jan", event: "Data Seeding & Migration execution" }
    ],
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
    <span className={`flex items-center px-3 py-1 rounded-full text-xs font-bold border ${styles[status] || styles.Planning}`}>
      {icons[status] || icons.Planning}
      {status}
    </span>
  );
};

// Modal Component untuk Detail Task
const ProjectDetailModal = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gray-50/50">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-xl shadow-sm ${
              item.category === "Security" ? "bg-red-50 text-red-600" :
              item.category === "Backend" ? "bg-gray-50 text-gray-800" :
              item.category === "System" ? "bg-cyan-50 text-cyan-600" :
              "bg-indigo-50 text-indigo-600"
            }`}>
              {item.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{item.title}</h2>
              <p className="text-sm text-gray-500 font-medium">{item.category} Architecture</p>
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

        <div className="overflow-y-auto p-0 flex flex-col md:flex-row h-full">
          <div className="flex-1 p-8 border-r border-gray-100">
            <div className="mb-8">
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
                </div>
              ) : item.image ? (
                <div className="w-full h-56 bg-gray-100 rounded-xl overflow-hidden mb-6 border border-gray-200 shadow-sm relative group">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="w-full h-48 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl border border-indigo-100 flex items-center justify-center mb-6 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-grid-slate-200 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]"></div>
                  <div className="text-center z-10">
                    <Layout className="w-12 h-12 text-indigo-200 mx-auto mb-2" />
                    <span className="text-sm text-indigo-400 font-medium">Platform Architecture</span>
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
                Key Deliverables & Specs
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

          <div className="w-full md:w-80 bg-gray-50/50 p-8 flex flex-col gap-8">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                Implementation Timeline
              </h3>
              <div className="space-y-0 relative">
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
                  <p className="text-sm text-gray-400 italic">No external links needed.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function AITFProjectDashboard() {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ["All", "Frontend", "Backend", "Security", "System"];

  const filteredData = filter === "All"
    ? aitfData
    : aitfData.filter(item => item.category === filter);

  const stats = {
    total: aitfData.length,
    completed: aitfData.filter(i => i.status === "Completed").length,
    ongoing: aitfData.filter(i => i.status === "Ongoing").length,
    planning: aitfData.filter(i => i.status === "Planning").length,
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-indigo-200 selection:text-indigo-900">
      {selectedProject && (
        <ProjectDetailModal
          item={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      <header className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-indigo-600 p-2 rounded-lg shadow-sm">
              <Terminal className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              AITF Documentation
            </span>
          </div>
          <div className="text-sm text-gray-500 font-medium">
            Project Architecture
          </div>
        </div>
      </header>

      <div className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            AITF (AI Talent Fair)
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Dokumentasi lengkap pengembangan platform AITF: Website Company Profile, CMS Dinamis, dan Certificate Generator Engine.
          </p>
          <div className="mt-4">
            <a 
              href="https://aitalent.id/home/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm hover:shadow-md transition-all"
            >
              <Globe className="w-4 h-4 mr-2" />
              Visit aitalent.id
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-10">
            {[
              { label: "Total Modules", value: stats.total, color: "text-gray-900" },
              { label: "Deployed", value: stats.completed, color: "text-emerald-600" },
              { label: "Development", value: stats.ongoing, color: "text-amber-600" },
              { label: "Design", value: stats.planning, color: "text-blue-600" },
            ].map((stat, idx) => (
              <div key={idx} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-20 px-4">
          <div className="text-center mb-10">
            <span className="text-indigo-600 font-bold text-xs uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full">Roadmap</span>
            <h2 className="text-2xl font-bold text-gray-900 mt-3 flex items-center justify-center gap-2">
              <Calendar className="w-6 h-6 text-indigo-600" />
              AITF Development Timeline
            </h2>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute top-[18px] left-0 w-full h-0.5 bg-gray-200 rounded-full"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {masterTimelineData.map((item, idx) => (
                <div key={idx} className="relative z-10 flex flex-col items-center text-center group">
                  <div className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white border-4 border-indigo-50 shadow-md mb-4 group-hover:scale-110 group-hover:border-indigo-100 transition-all duration-300 ring-1 ring-gray-100">
                    <div className="w-3 h-3 bg-indigo-600 rounded-full"></div>
                  </div>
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedProject(item)}
              className="group relative bg-white rounded-2xl p-6 border border-gray-200 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-100/50 transition-all duration-300 cursor-pointer overflow-hidden hover:-translate-y-1"
            >
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-indigo-50 rounded-full blur-2xl group-hover:bg-indigo-100 transition-all"></div>
              <div className="flex justify-between items-start mb-4 relative z-10">
                <div className={`p-3 rounded-lg ${
                  item.category === "Security" ? "bg-red-50 text-red-600" :
                  item.category === "Backend" ? "bg-gray-50 text-gray-800" :
                  item.category === "System" ? "bg-cyan-50 text-cyan-600" :
                  "bg-indigo-50 text-indigo-600"
                }`}>
                  {item.icon}
                </div>
                <StatusBadge status={item.status} />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {item.description}
              </p>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                <div className="flex -space-x-2">
                  {[1, 2].map(i => (
                    <div key={i} className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white"></div>
                  ))}
                </div>
                <span className="text-xs font-semibold text-indigo-600 flex items-center group-hover:underline">
                  View Module <ChevronRight className="w-3 h-3 ml-1" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {filteredData.length === 0 && (
          <div className="text-center py-20">
            <Filter className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900">No modules found</h3>
            <p className="text-gray-500">Try changing the category filter.</p>
          </div>
        )}
      </div>

      <footer className="bg-white border-t border-gray-200 py-8 text-center text-gray-500 text-sm">
        <p>&copy; 2026 AITF Project Team. All systems operational.</p>
      </footer>
    </div>
  );
}
