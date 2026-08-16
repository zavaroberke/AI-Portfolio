import React, { useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

export default function Carousel({ carouselId, slides, contextTitle, contextDescription, solutionTitle, solutionDescription }) {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomedSlide, setZoomedSlide] = useState(null);

  useEffect(() => {
    if (!zoomedSlide) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setZoomedSlide(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [zoomedSlide]);

  const handleScroll = () => {
    const container = containerRef.current;
    if (!container) return;
    const index = Math.round(container.scrollLeft / container.offsetWidth);
    setActiveIndex(index);
  };

  const goToSlide = (index) => {
    const container = containerRef.current;
    if (!container) return;
    container.scrollTo({ left: index * container.offsetWidth, behavior: 'smooth' });
  };

  const scrollCarousel = (direction) => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const scrollAmount = container.offsetWidth;
    const maxScroll = container.scrollWidth - container.clientWidth;
    const currentScroll = container.scrollLeft;
    let newScroll = currentScroll + (direction * scrollAmount);

    if (direction === 1 && currentScroll >= maxScroll - 10) {
      container.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (direction === -1 && currentScroll <= 10) {
      container.scrollTo({ left: maxScroll, behavior: 'smooth' });
    } else {
      container.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
      {/* Carousel Slides */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="carousel-container flex overflow-x-auto snap-x snap-mandatory scroll-smooth"
        style={{ scrollBehavior: 'smooth' }}
      >
        {/* First Slide: Text Context */}
        <div className="min-w-full p-12 md:p-16 flex flex-col justify-center items-start snap-center bg-white">
          <div className="w-full">
            <div className="inline-block px-3 py-1 bg-gray-100 text-xs font-semibold rounded-full mb-4">THE CONTEXT</div>
            <h3 className="text-[19px] font-medium mb-4">{contextTitle}</h3>
            <p className="text-[15px] text-gray-600 mb-8 leading-relaxed">
              {contextDescription}
            </p>
            <h3 className="text-[19px] font-medium mb-4">{solutionTitle}</h3>
            <p className="text-[15px] text-gray-600 leading-relaxed">
              {solutionDescription}
            </p>
          </div>
          <div className="mt-12 text-base text-gray-700 font-medium flex items-center gap-2">
            ✨ Swipe to see the demo <i className="fa-solid fa-arrow-right ml-1 text-indigo-600"></i>
          </div>
        </div>

        {/* Image Slides */}
        {slides.slice(1).map((slide, idx) => (
          <div
            key={idx}
            className={`min-w-full flex flex-col items-center justify-center snap-center relative ${
              slide.bgGray ? 'bg-gray-200' : 'bg-gray-100'
            }`}
          >
            <div className="h-[380px] w-full p-4 md:p-5 flex items-center justify-center relative">
              <div className="relative w-full h-full bg-white rounded-lg shadow-sm border border-gray-100 flex items-center justify-center overflow-hidden">
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="max-w-full max-h-full object-contain"
                />
                <div className="absolute inset-0 flex items-center justify-center -z-10">
                  <i className={`fa-solid ${slide.icon} text-4xl text-gray-300`}></i>
                </div>
                <button
                  onClick={() => setZoomedSlide(slide)}
                  aria-label="Zoom image"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur border border-gray-200 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-white shadow-sm transition-colors"
                >
                  <i className="fa-solid fa-magnifying-glass-plus text-sm"></i>
                </button>
              </div>
            </div>
            {slide.caption && (
              <div className="w-full px-6 py-4 text-center">
                <p className="text-sm font-medium text-gray-700">{slide.caption}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom control bar: prev arrow, slide dots, next arrow */}
      <div className="flex items-center justify-center gap-4 py-4 border-t border-gray-100">
        <button
          onClick={() => scrollCarousel(-1)}
          aria-label="Previous slide"
          className="w-9 h-9 shrink-0 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:border-gray-300 transition-colors"
        >
          <i className="fa-solid fa-chevron-left text-sm"></i>
        </button>

        <div className="flex items-center gap-1.5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === activeIndex ? 'w-6 bg-indigo-600' : 'w-1.5 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => scrollCarousel(1)}
          aria-label="Next slide"
          className="w-9 h-9 shrink-0 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:border-gray-300 transition-colors"
        >
          <i className="fa-solid fa-chevron-right text-sm"></i>
        </button>
      </div>

      {/* Zoomed Image Lightbox */}
      {zoomedSlide && createPortal(
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-6"
          onClick={() => setZoomedSlide(null)}
        >
          <button
            onClick={() => setZoomedSlide(null)}
            aria-label="Close zoomed image"
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
          <div
            className="flex flex-col items-center gap-4 max-w-[95vw] max-h-[95vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={zoomedSlide.src}
              alt={zoomedSlide.alt}
              className="max-w-full max-h-[85vh] object-contain rounded"
            />
            {zoomedSlide.caption && (
              <p className="text-sm text-gray-300 text-center max-w-2xl">{zoomedSlide.caption}</p>
            )}
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
