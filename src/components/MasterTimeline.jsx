import React from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

const MasterTimeline = ({ timelineData }) => {
  const scrollRef = React.useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 280;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="max-w-5xl mx-auto mb-20 px-4">
      <div className="text-center mb-10">
        <span className="text-indigo-600 font-bold text-xs uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full">Roadmap</span>
        <h2 className="text-2xl font-bold text-gray-900 mt-3 flex items-center justify-center gap-2">
          <Calendar className="w-6 h-6 text-indigo-600" />
          Overall Timeline
        </h2>
      </div>

      <div className="relative">
        {/* Scroll Buttons */}
        <button
          onClick={() => scroll('left')}
          className="absolute -left-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow-lg border border-gray-200 opacity-80 hover:opacity-100 transition-all hover:scale-110"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => scroll('right')}
          className="absolute -right-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow-lg border border-gray-200 opacity-80 hover:opacity-100 transition-all hover:scale-110"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Scrollable Container */}
        <div
          ref={scrollRef}
          className="overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          <div className="relative flex gap-6" style={{ width: 'max-content' }}>
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-[18px] left-0 w-full h-0.5 bg-gray-200 rounded-full"></div>

            {timelineData.map((item, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center group h-full" style={{ width: '200px', scrollSnapAlign: 'center', flexShrink: 0 }}>
                {/* Timeline Node */}
                <div className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white border-4 border-indigo-50 shadow-md mb-4 group-hover:scale-110 group-hover:border-indigo-100 transition-all duration-300 ring-1 ring-gray-100 flex-shrink-0">
                  <div className="w-3 h-3 bg-indigo-600 rounded-full"></div>
                </div>

                {/* Content Card */}
                <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-indigo-200 transition-all w-full relative overflow-hidden group-hover:-translate-y-1 flex-1 flex flex-col">
                  <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-indigo-600 uppercase">{item.date}</span>
                    <span className="text-[10px] font-medium text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100 whitespace-nowrap">{item.category}</span>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 mb-2 leading-tight text-left">{item.title}</h3>
                  <div className="flex-1 text-left">
                    <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Hint */}
        <p className="text-center text-xs text-gray-400 mt-3 font-medium">
          ← Geser untuk melihat timeline lengkap →
        </p>
      </div>
    </div>
  );
};

export default MasterTimeline;
