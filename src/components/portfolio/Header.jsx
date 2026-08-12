import React from 'react';

export default function Header() {
  return (
    <header className="fixed w-full top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="text-lg font-semibold tracking-tight">Berke Zavaro</div>
        <div className="flex items-center space-x-6 text-sm">
           <span className="hidden sm:inline text-gray-500">053-5458069</span>
         </div>
      </div>
    </header>
  );
}
