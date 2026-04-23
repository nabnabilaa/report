import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, Calendar, Award, FileText, CheckCircle, Link as LinkIcon } from 'lucide-react';
import HeroSection from './HeroSection';
import MasterTimeline from './MasterTimeline';
import ProjectGrid from './ProjectGrid';
import { renderIcon } from '../utils/iconMap';
import StatusBadge from './StatusBadge';
import ImageSlider from './ImageSlider';

const PresentationMode = ({ 
  timelineData, 
  projects, 
  onExit, 
  stats 
}) => {
  // Slides: 0 (Hero) + 1 (Timeline) + projects.length
  const totalSlides = 2 + projects.length; 
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideContainerRef = React.useRef(null);

  // Scroll to top on slide change
  useEffect(() => {
    if (slideContainerRef.current) {
      slideContainerRef.current.scrollTo(0, 0);
    }
  }, [currentSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        if (currentSlide === totalSlides - 1) {
          onExit(); // Exit if it's the last slide
        } else {
          setCurrentSlide(prev => Math.min(prev + 1, totalSlides - 1));
        }
      } else if (e.key === 'ArrowLeft') {
        setCurrentSlide(prev => Math.max(prev - 1, 0));
      } else if (e.key === 'Escape') {
        onExit();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onExit, totalSlides, currentSlide]);

  const nextSlide = () => {
    if (currentSlide === totalSlides - 1) {
        onExit();
    } else {
        setCurrentSlide(prev => Math.min(prev + 1, totalSlides - 1));
    }
  };
  const prevSlide = () => setCurrentSlide(prev => Math.max(prev - 1, 0));

  // Helper to render project slide
  const renderProjectSlide = (index) => {
    const item = projects[index];
    if (!item) return null;

    return (
      <div className="animate-fade-in max-w-6xl mx-auto w-full h-full flex flex-col justify-center py-8">
        {/* Header Section */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gray-50/50 rounded-t-2xl">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-xl shadow-sm ${item.category === "HR Project" ? "bg-pink-50 text-pink-600" :
              item.category === "AI & Data" ? "bg-cyan-50 text-cyan-600" :
                item.category === "Training" ? "bg-orange-50 text-orange-600" :
                  "bg-indigo-50 text-indigo-600"
              }`}>
              {renderIcon(item.icon)}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">{item.title}</h2>
              <p className="text-sm text-gray-500 font-medium">{item.category} Division</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <StatusBadge status={item.status} />
          </div>
        </div>

        {/* Content Body */}
        <div className="flex flex-col md:flex-row bg-white rounded-b-2xl shadow-xl overflow-hidden border border-gray-100 flex-1">
           {/* Left Column: Images & Details */}
           <div className="flex-1 p-8 border-r border-gray-100 overflow-y-auto">
             <div className="mb-8">
               <ImageSlider images={item.images || (item.image ? [item.image] : [])} />
             </div>

             <div className="space-y-6">
                <div>
                   <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-indigo-500" />
                    Description
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {item.description}
                  </p>
                </div>

                <div>
                   <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                    <CheckCircle className="w-5 h-5 mr-2 text-indigo-500" />
                    Key Deliverables
                  </h3>
                  <ul className="grid grid-cols-1 gap-3">
                    {item.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start bg-gray-50 p-4 rounded-lg border border-gray-100">
                         <div className="mt-1.5 w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0 mr-3"></div>
                        <span className="text-gray-700 font-medium">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
             </div>
           </div>

           {/* Right Column: Timeline & Links */}
           <div className="w-full md:w-96 bg-gray-50/50 p-8 flex flex-col gap-8 overflow-y-auto">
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

            {/* Links Section */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center">
                <Award className="w-4 h-4 mr-2" />
                Resources & Links
              </h3>
              <div className="flex flex-col gap-3">
                {item.links && item.links.length > 0 ? (
                  item.links.map((link, idx) => (
                    <a
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-3 p-3 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all cursor-pointer hover:-translate-y-0.5 bg-white group`}
                    >
                      <div className={`p-2 rounded-full ${link.color ? link.color.replace('text-', 'bg-').replace('600', '100') : 'bg-gray-100'}`}>
                        {link.icon ? renderIcon(link.icon, "w-4 h-4 text-indigo-600") : <LinkIcon className="w-4 h-4" />}
                      </div>
                      <span className="text-sm font-bold text-gray-700 group-hover:text-indigo-600 transition-colors">{link.label}</span>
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
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-white overflow-hidden flex flex-col">
      {/* Presentation Controls */}
      <div className="absolute top-4 right-4 z-50 flex gap-2">
        <div className="bg-black/80 text-white px-3 py-1.5 rounded-full text-xs font-mono font-bold backdrop-blur-sm">
          SLIDE {currentSlide + 1}/{totalSlides}
        </div>
        <button 
          onClick={onExit}
          className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow-lg transition-transform hover:scale-110"
          title="Exit Presentation (Esc)"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation Buttons (Floating) */}
      <button 
        onClick={prevSlide}
        disabled={currentSlide === 0}
        className={`absolute left-4 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full shadow-xl transition-all ${
          currentSlide === 0 
            ? 'bg-gray-100 text-gray-300 cursor-not-allowed' 
            : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-110'
        }`}
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button 
        onClick={nextSlide}
        className={`absolute right-4 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full shadow-xl transition-all bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-110`}
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Content Content Area */}
      <div ref={slideContainerRef} className="flex-1 overflow-y-auto">
        <div className="min-h-full flex flex-col justify-center py-10">
          
          {/* SLIDE 1: HERO / OVERVIEW */}
          {currentSlide === 0 && (
            <div className="animate-fade-in px-8 max-w-7xl mx-auto w-full">
              <div className="text-center mb-8">
                <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-700 text-sm font-bold tracking-wide mb-4">
                  EXECUTIVE SUMMARY
                </span>
                <h1 className="text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                  Laporan<br/>
                  <span className="text-indigo-600">Keseluruhan</span>
                </h1>
              </div>
              <HeroSection stats={stats} />
            </div>
          )}

          {/* SLIDE 2: TIMELINE */}
          {currentSlide === 1 && (
            <div className="animate-fade-in px-8 w-full">
              <div className="text-center mb-12">
                <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-700 text-sm font-bold tracking-wide mb-4">
                  MONTHLY ROADMAP
                </span>
                <h1 className="text-4xl font-bold text-gray-900">Project Timeline & Milestones</h1>
              </div>
              <div className="scale-110 origin-top transform transition-transform">
                <MasterTimeline timelineData={timelineData} />
              </div>
            </div>
          )}

          {/* PROJECT SLIDES: 3 onwards */}
          {currentSlide >= 2 && renderProjectSlide(currentSlide - 2)}

        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-1.5 bg-gray-100 w-full">
        <div 
          className="h-full bg-indigo-600 transition-all duration-500 ease-out"
          style={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}
        ></div>
      </div>
    </div>
  );
};

export default PresentationMode;