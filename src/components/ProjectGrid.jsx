import React from 'react';
import { ChevronRight } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { renderIcon } from '../utils/iconMap';

const ProjectGrid = ({ projects, onProjectClick }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((item) => (
        <div
          key={item.id}
          onClick={() => onProjectClick(item)}
          className="group relative bg-white rounded-2xl p-6 border border-gray-200 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-100/50 transition-all duration-300 cursor-pointer overflow-hidden hover:-translate-y-1"
        >
          {/* Background Decoration */}
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-indigo-50 rounded-full blur-2xl group-hover:bg-indigo-100 transition-all"></div>

          {/* Header Card */}
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className={`p-3 rounded-lg ${
              item.category === "HR Project" ? "bg-pink-50 text-pink-600" :
              item.category === "AI & Data" ? "bg-cyan-50 text-cyan-600" :
              item.category === "Training" ? "bg-orange-50 text-orange-600" :
              "bg-indigo-50 text-indigo-600"
            }`}>
              {renderIcon(item.icon)}
            </div>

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
                {[1,2].map(i => (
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
  );
};

export default ProjectGrid;
