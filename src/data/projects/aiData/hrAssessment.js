// --- IMAGE IMPORTS ---
import hr1 from '../../../image/HR Online Assessment/Screenshot 2026-02-10 114325.png';
import hr2 from '../../../image/HR Online Assessment/Screenshot 2026-02-10 114342.png';
import hr3 from '../../../image/HR Online Assessment/Screenshot 2026-02-10 114401.png';
import hr4 from '../../../image/HR Online Assessment/Screenshot 2026-02-10 114420.png';
import hr5 from '../../../image/HR Online Assessment/Screenshot 2026-02-10 114444.png';
import hr6 from '../../../image/HR Online Assessment/Screenshot 2026-02-10 114501.png';
import hr7 from '../../../image/HR Online Assessment/Screenshot 2026-02-10 114559.png';
import hr8 from '../../../image/HR Online Assessment/screencapture-maxy-assessment-vercel-app-dashboard-2026-02-10-11_43_01.png';
import hr9 from '../../../image/HR Online Assessment/screencapture-maxy-assessment-vercel-app-login-2026-02-10-11_42_24.png';
import hr10 from '../../../image/HR Online Assessment/screencapture-maxy-assessment-vercel-app-register-2026-02-10-11_42_33.png';

export const hrAssessment = {
  id: 7,
  title: "HR: Online Assessment",
  category: "AI & Data",
  status: "Completed",
  icon: "Users",
  images: [
    hr9,   // 1. Login Page
    hr10,  // 2. Register Page
    hr8,   // 3. Dashboard
    hr1,   // 4. Screenshot 114325
    hr2,   // 5. Screenshot 114342
    hr3,   // 6. Screenshot 114401
    hr4,   // 7. Screenshot 114420
    hr5,   // 8. Screenshot 114444
    hr6,   // 9. Screenshot 114501
    hr7,   // 10. Screenshot 114559
  ],
  description: "Digitalisasi total proses psikotes kandidat dari manual/vendor pihak ke-3 menjadi platform internal terpusat. Mendukung role Admin untuk monitoring dan User untuk pengerjaan tes secara real-time.",
  details: [
    "Core: Auth System (Register/Login) & Role Management (Admin/User)",
    "User: Dashboard Hasil, Tes DISC Digital & Tes Kraepelin",
    "Admin: Dashboard Monitoring, Search & Filtering Data Kandidat",
    "Admin: Fitur Export Data Hasil Test ke CSV"
  ],
  timeline: [
    { date: "23-26 Jan", event: "Analisis Masalah: Manual & 3rd Party Cost" },
    { date: "04-06 Feb", event: "Development: Auth, DISC & Kraepelin Logic" },
    { date: "09 Feb", event: "Development: Admin Dashboard & Export CSV" },
    { date: "10 Feb", event: "Deployment & User Acceptance Testing" }
  ],
  links: [
    { label: "App Link", url: "https://maxy-assessment.vercel.app/", icon: "Globe", color: "bg-pink-100 text-pink-600" }
  ]
};
