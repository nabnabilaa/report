import React from 'react';
import {
  X,
  Calendar,
  Award,
  FileText,
  CheckCircle,
  ChevronRight,
  Link as LinkIcon,
  Layout
} from 'lucide-react';
import StatusBadge from './StatusBadge';
import { renderIcon } from '../utils/iconMap';
import ImageSlider from './ImageSlider';
import MermaidDiagram from './MermaidDiagram';


const ProjectDetailModal = ({ item, onClose }) => {
  if (!item) return null;

  // DEBUG: Check what data modal receives
  console.log('Modal item:', item);
  console.log('Modal item.images:', item.images);
  console.log('Modal item.image:', item.image);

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
              {renderIcon(item.icon)}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{item.title}</h2>
              <p className="text-sm text-gray-500 font-medium">{item.category} Division</p>
            </div>
          </div>
          <div className="flex items-center gap-4">

            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Modal Body - Scrollable */}
        <div className="overflow-y-auto p-0 flex flex-col h-full">
          <div className="flex flex-col md:flex-row border-b border-gray-100">

          {/* Left Column: Details & Images */}
          <div className="flex-1 p-8 border-r border-gray-100">
            <div className="mb-8">
              {/* Image Slider Component */}
              {/* Horizontal Scroll Gallery */}
              <ImageSlider images={item.images || (item.image ? [item.image] : [])} />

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
                        {link.icon ? renderIcon(link.icon, "w-4 h-4") : <LinkIcon className="w-4 h-4" />}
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

          {/* Full Width Diagrams Rendering Section */}
          {item.diagrams && item.diagrams.length > 0 && (
            <div className="p-8 bg-white">
              <div className="max-w-5xl mx-auto space-y-8">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center border-b border-gray-200 pb-4 mb-8">
                  <Layout className="w-6 h-6 mr-3 text-indigo-600" />
                  System Architecture Diagrams
                </h3>
                
                <div className="space-y-12">
                  {item.diagrams.map((diagram, idx) => (
                    <div key={idx} className="bg-gray-50 p-8 rounded-2xl border border-gray-200 shadow-sm transition-shadow hover:shadow-md">
                      <div className="mb-6">
                        <h4 className="text-xl font-bold text-indigo-900 mb-2">{diagram.title}</h4>
                        {diagram.description && (
                          <p className="text-base text-gray-600">{diagram.description}</p>
                        )}
                      </div>
                      <div className="bg-white rounded-xl p-4 shadow-inner border border-gray-100">
                        <MermaidDiagram chart={diagram.code} id={idx} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailModal;
