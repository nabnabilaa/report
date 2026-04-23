import React from 'react';
import { Terminal } from 'lucide-react';

const Header = () => {
  return (
    <header className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-indigo-600 p-2 rounded-lg shadow-sm">
            <Terminal className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
            IT Team Journey
          </span>
        </div>
        <div className="text-sm text-gray-500 font-medium">
          Laporan Keseluruhan
        </div>
      </div>
    </header>
  );
};

export default Header;
