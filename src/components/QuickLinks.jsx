import React from 'react';
import { ExternalLink, Globe } from 'lucide-react';

const links = [
  { name: 'CMS Maxy', url: 'https://cms.maxy.academy/login' },
  { name: 'LMS Maxy', url: 'https://maxy.academy/' },
  { name: 'Happily Productive 3.0', url: 'https://happily-productive-3-0.vercel.app/' },
  { name: 'Assessment Maxy', url: 'https://assessment.maxy.academy/' },
  { name: 'Lead Sales Assistant', url: 'https://lead-sales-assistant.vercel.app/' },
  { name: 'Maxy RAG Sales', url: 'https://maxy-rag-sales-layout-aware-hierarchical-section-level-chunkin.streamlit.app/' },
  { name: 'Maxy Blast', url: 'https://maxy-blast.vercel.app/' },
  { name: 'Vero AI Maxy', url: 'https://vero-ai-maxy.vercel.app/' },
  { name: 'LMS Nabila Test', url: 'https://lms-nabila-test.vercel.app/login' },
  { name: 'AI CompTIA', url: 'https://ai-comptia.vercel.app/' },
  { name: 'Quiz Maxy', url: 'https://quiz-maxy.vercel.app/' },
  { name: 'AITF Home', url: 'https://aitalent.id/home/' },
  { name: 'Belajar UI/UX', url: 'https://belajaruiux.vercel.app/' },
  { name: 'Frontend DevStar', url: 'https://frontend-devstar.vercel.app/' },
  { name: 'Backend Laravel Peach', url: 'https://backend-laravel-peach.vercel.app/' },
  { name: 'Git Master Mauve', url: 'https://git-master-mauve.vercel.app/' },
  { name: 'Ethical Hacking Lilac', url: 'https://ethical-hacking-lilac.vercel.app/' }
];

const QuickLinks = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Globe className="w-5 h-5 text-indigo-600" />
          Project Live Previews
        </h2>
        <div className="flex flex-wrap gap-3">
          {links.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 hover:bg-indigo-50 border border-gray-200 hover:border-indigo-200 text-sm font-medium text-gray-700 hover:text-indigo-700 rounded-lg transition-colors group"
            >
              {link.name}
              <ExternalLink className="w-3.5 h-3.5 text-gray-400 group-hover:text-indigo-500" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickLinks;
