// --- IMAGE IMPORTS ---
import bk1 from '../../../image/LMS Bina Karya/WhatsApp Image 2026-02-10 at 1.37.23 PM (1).jpeg';
import bk2 from '../../../image/LMS Bina Karya/WhatsApp Image 2026-02-10 at 1.37.23 PM.jpeg';
import bk3 from '../../../image/LMS Bina Karya/WhatsApp Image 2026-02-10 at 1.37.24 PM.jpeg';

export const binaKarya = {
  id: 4,
  title: "LMS & CMS Bina Karya",
  category: "Development",
  status: "Completed",
  icon: "Server",
  images: [bk1, bk2, bk3],
  description: "Sistem manajemen pembelajaran terintegrasi untuk Bimbingan Konseling yang mencakup LMS, CMS, dan pelaporan siswa.",
  details: ["Learning Management System", "Content Management System", "Student Reporting"],
  timeline: [
    { date: "Jan 05", event: "Requirement Gathering" },
    { date: "Jan 25", event: "Final Delivery" }
  ],
  links: [
    { label: "Preview", url: "#", icon: "Globe", color: "bg-blue-100 text-blue-600" }
  ]
};
