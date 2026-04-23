// --- IMAGE IMPORTS ---
import rag1 from '../../../image/Chatbot RAG Advanced/Screenshot 2026-02-10 120838.png';
import rag2 from '../../../image/Chatbot RAG Advanced/Screenshot 2026-02-10 120943.png';
import rag3 from '../../../image/Chatbot RAG Advanced/Screenshot 2026-02-10 121037.png';

export const ragChatbot = {
  id: 6,
  title: "Chatbot RAG Advanced",
  category: "AI & Data",
  status: "Completed",
  icon: "Brain",
  images: [rag1, rag2, rag3],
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
    { date: "02-05 Jan", event: "Data Gathering (Notion & Scraper)" },
    { date: "05-07 Jan", event: "Data Cleaning & JSON Formatting" },
    { date: "09-20 Jan", event: "Research (Fine-tuning vs RAG) & Benchmarking" },
    { date: "30 Jan", event: "Impl: Layout-Aware Hierarchical Chunking" },
    { date: "02 Feb", event: "Deployment to Streamlit" }
  ],
  links: [
    { label: "Demo AI", url: "https://maxy-rag-sales-layout-aware-hierarchical-section-level-chunkin.streamlit.app/", icon: "Brain", color: "bg-indigo-100 text-indigo-600" }
  ]
};
