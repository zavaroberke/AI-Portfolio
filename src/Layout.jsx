import React from 'react';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap');

        * {
          font-family: 'Inter', sans-serif;
        }

        .carousel-container {
          scroll-behavior: smooth;
        }

        .carousel-container::-webkit-scrollbar {
          display: none;
        }

        ::selection {
          background-color: #e5e7eb;
        }
      `}</style>
      {children}
    </div>
  );
}
