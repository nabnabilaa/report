import React from 'react';

const HeroSection = ({ stats }) => {
  return (
    <div className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Progress & Development
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          {/* Rekapitulasi aktivitas tim IT secara keseluruhan. Klik pada kartu project untuk melihat detail lengkap, timeline, dan dokumen terkait. */}
        </p>
        

      </div>
    </div>
  );
};

export default HeroSection;
