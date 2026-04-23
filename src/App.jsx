import React, { useState } from 'react';
import { Filter, Presentation } from 'lucide-react';

// Components
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import MasterTimeline from './components/MasterTimeline';
import ProjectGrid from './components/ProjectGrid';
import ProjectDetailModal from './components/ProjectDetailModal';
import Footer from './components/Footer';
import QuickLinks from './components/QuickLinks';

// Data - now modular!
import { januaryData } from './data/projects';
import { masterTimelineData } from './data/masterTimeline';
import { categories } from './data/categories';

export default function ITJourneyDashboard() {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  // DEBUG: Check if data is loaded correctly
  console.log('januaryData:', januaryData);
  console.log('First project images:', januaryData[0]?.images);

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
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-indigo-200 selection:text-indigo-900 relative">


      {/* Modal Overlay Render */}
      {selectedProject && (
        <ProjectDetailModal 
          item={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}

      {/* Header */}
      <Header />

      {/* Hero Section */}
      <HeroSection stats={stats} />

      {/* Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">


        <QuickLinks />

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 ring-2 ring-indigo-500 ring-offset-2 ring-offset-gray-50"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:text-gray-900 hover:border-gray-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <ProjectGrid 
          projects={filteredData} 
          onProjectClick={setSelectedProject} 
        />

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
      <Footer />
    </div>
  );
}
