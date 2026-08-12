import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

export default function ZoomableImage({ src, alt, className, imgClassName }) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!zoomed) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setZoomed(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [zoomed]);

  return (
    <div className={`relative overflow-hidden ${className || ''}`}>
      <img src={src} alt={alt} className={imgClassName || 'w-full h-full object-contain'} />
      <button
        onClick={() => setZoomed(true)}
        aria-label="Zoom image"
        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur border border-gray-200 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-white shadow-sm transition-colors"
      >
        <i className="fa-solid fa-magnifying-glass-plus text-sm"></i>
      </button>

      {zoomed && createPortal(
        <div
          className="fixed inset-0 z-[100] bg-black/90 overflow-auto"
          onClick={() => setZoomed(false)}
        >
          <button
            onClick={() => setZoomed(false)}
            aria-label="Close zoomed image"
            className="fixed top-4 right-4 z-[101] w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
          >
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
          <div className="py-16 px-4">
            <img
              src={src}
              alt={alt}
              className="mx-auto w-full max-w-[1600px] h-auto rounded"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
