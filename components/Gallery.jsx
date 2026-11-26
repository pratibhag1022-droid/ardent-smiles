'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Maximize2, Sparkles } from 'lucide-react';

const images = [
  '/img/Gallery/15.webp',
  '/img/Gallery/16.webp',
  '/img/Gallery/17.webp',
  '/img/Gallery/18.webp',
  '/img/Gallery/19.webp',
  '/img/Gallery/29.jpg',
  '/img/Gallery/21.jpg',
  '/img/Gallery/newImg.png',
  '/img/Gallery/23.jpg',
  '/img/Gallery/24.jpg',
  '/img/Gallery/25.jpg',
  '/img/Gallery/gImg34.webp',
  '/img/Gallery/gImg35.png',
];

const springTransition = {
  type: 'spring',
  stiffness: 240,
  damping: 26,
};

export default function Gallery({ customHeading }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [windowWidth, setWindowWidth] = useState(1200);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, []);

  // Keyboard navigation for lightbox modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === 'ArrowRight') {
        nextSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prevSlide, nextSlide]);

  // Lock body scroll when lightbox is active
  useEffect(() => {
    if (isLightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isLightboxOpen]);

  const handleCardClick = (idx, offset) => {
    if (isDragging) return;
    if (offset === 0) {
      setIsLightboxOpen(true);
    } else {
      setCurrentIndex(idx);
    }
  };

  const isMobile = windowWidth < 640;
  const isTablet = windowWidth >= 640 && windowWidth < 1024;
  const cardWidth = isMobile ? 260 : isTablet ? 300 : 330;
  const cardHeight = isMobile ? 350 : isTablet ? 390 : 420;
  const spacing = isMobile ? 180 : isTablet ? 230 : 270;

  return (
    <section
      id="gallery"
      className="scroll-mt-24 relative py-12 lg:py-16 bg-[#071D3D] text-white overflow-hidden flex flex-col justify-center"
    >
      {/* Background Graphic Asset with deep royal blue overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/images/gallery-bg.jpg"
          alt="Geometric Background"
          className="w-full h-full object-cover object-center pointer-events-none select-none opacity-40"
        />
        {/* Balanced gradient overlay for rich contrast & depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#071D3D]/95 via-[#071D3D]/80 to-[#071D3D]/95 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-[#0B2A56]/60 via-[#F5C542]/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        {/* Editorial Header */}
        <div className="text-center mb-6 sm:mb-8">
          {customHeading || (
            <>
              {/* Subtle Eyebrow Tag */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-[#F5C542]/30 text-[#F5C542] text-xs font-semibold tracking-wider uppercase mb-3 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#F5C542]" />
                <span>Smile Transformations</span>
              </div>

              {/* Main Headline */}
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-2">
                Smile Transformations at{' '}
                <span className="bg-gradient-to-r from-[#F5C542] via-[#FFD700] to-[#E5A823] bg-clip-text text-transparent">
                  Ardent Smiles
                </span>
              </h2>

              {/* Subheadline */}
              <p className="text-xs sm:text-sm md:text-base text-slate-300 max-w-xl mx-auto font-normal">
                Stories that inspire confidence in your next dental visit.
              </p>
            </>
          )}
        </div>

        {/* 3D Depth Carousel Container */}
        <div className="relative w-full flex items-center justify-center [perspective:1200px] select-none my-2 sm:my-4">
          {/* Circular Previous Button */}
          <button
            onClick={prevSlide}
            className="absolute left-1 sm:left-4 lg:left-8 z-40 p-3 sm:p-3.5 rounded-full bg-[#0B2A56]/85 hover:bg-[#F5C542] text-white hover:text-[#071D3D] border border-white/15 hover:border-[#F5C542] shadow-[0_8px_20px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-200 transform hover:scale-110 active:scale-95 cursor-pointer focus:outline-none"
            aria-label="Previous transformation"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* 3D Stage */}
          <div
            className="relative flex items-center justify-center [transform-style:preserve-3d]"
            style={{ width: '100%', height: `${cardHeight + 20}px` }}
          >
            {images.map((src, idx) => {
              // Calculate circular offset relative to current index
              let offset = idx - currentIndex;
              const half = images.length / 2;
              if (offset > half) offset -= images.length;
              if (offset < -half) offset += images.length;

              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;

              // Transform calculations
              let x = offset * spacing;
              let scale = 1;
              let rotateY = 0;
              let zIndex = 10;
              let opacity = 1;
              let pointerEvents = 'auto';

              if (isCenter) {
                scale = 1;
                rotateY = 0;
                zIndex = 30;
                opacity = 1;
              } else if (absOffset === 1) {
                scale = isMobile ? 0.84 : 0.86;
                rotateY = offset > 0 ? -22 : 22; // Inward rotation
                zIndex = 20;
                opacity = isMobile ? 0.45 : 0.65;
              } else if (absOffset === 2) {
                scale = 0.72;
                rotateY = offset > 0 ? -34 : 34;
                zIndex = 10;
                opacity = isMobile ? 0 : 0.3;
                pointerEvents = isMobile ? 'none' : 'auto';
              } else {
                scale = 0.6;
                rotateY = offset > 0 ? -40 : 40;
                zIndex = 0;
                opacity = 0;
                pointerEvents = 'none';
              }

              return (
                <motion.div
                  key={src}
                  layout
                  className={`absolute rounded-3xl overflow-hidden cursor-pointer select-none ${
                    isCenter
                      ? 'ring-4 ring-[#F5C542]/50 shadow-[0_20px_50px_rgba(7,29,61,0.8),0_0_35px_rgba(245,197,66,0.25)]'
                      : 'border border-white/10 shadow-lg'
                  }`}
                  style={{
                    width: `${cardWidth}px`,
                    height: `${cardHeight}px`,
                    pointerEvents,
                  }}
                  animate={{
                    x,
                    scale,
                    rotateY,
                    zIndex,
                    opacity,
                  }}
                  transition={springTransition}
                  drag={isCenter ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragStart={() => setIsDragging(true)}
                  onDragEnd={(e, info) => {
                    const threshold = 40;
                    if (info.offset.x > threshold || info.velocity.x > 300) {
                      prevSlide();
                    } else if (info.offset.x < -threshold || info.velocity.x < -300) {
                      nextSlide();
                    }
                    setTimeout(() => setIsDragging(false), 80);
                  }}
                  onClick={() => handleCardClick(idx, offset)}
                >
                  {/* Photo with object-cover object-top so faces are never cropped */}
                  <img
                    src={src}
                    alt={`Smile Transformation Case ${idx + 1}`}
                    className="w-full h-full object-cover object-top select-none pointer-events-none"
                    loading="lazy"
                  />

                  {/* Gradient & Overlay Effects */}
                  {isCenter ? (
                    <>
                      {/* Subtle Bottom Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#071D3D]/90 via-[#071D3D]/25 to-transparent pointer-events-none" />

                      {/* Expand Icon Badge */}
                      <div className="absolute top-3.5 right-3.5 p-2 rounded-full bg-[#071D3D]/80 text-[#F5C542] border border-[#F5C542]/40 backdrop-blur-md opacity-90 hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-4 h-4" />
                      </div>

                      {/* Card Details Footer */}
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between pointer-events-none">
                        <div className="bg-[#071D3D]/85 backdrop-blur-md border border-white/15 px-3 py-1 rounded-full text-xs font-medium text-slate-200">
                          Case #{String(idx + 1).padStart(2, '0')}
                        </div>
                        <span className="text-[11px] font-semibold text-[#F5C542] tracking-wider uppercase bg-[#F5C542]/15 border border-[#F5C542]/30 px-2.5 py-1 rounded-full backdrop-blur-md">
                          Click to View
                        </span>
                      </div>
                    </>
                  ) : (
                    /* Inactive Card Dim Overlay */
                    <div className="absolute inset-0 bg-[#071D3D]/40 backdrop-blur-[0.5px] hover:bg-[#071D3D]/20 transition-colors" />
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Circular Next Button */}
          <button
            onClick={nextSlide}
            className="absolute right-1 sm:right-4 lg:right-8 z-40 p-3 sm:p-3.5 rounded-full bg-[#0B2A56]/85 hover:bg-[#F5C542] text-white hover:text-[#071D3D] border border-white/15 hover:border-[#F5C542] shadow-[0_8px_20px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-200 transform hover:scale-110 active:scale-95 cursor-pointer focus:outline-none"
            aria-label="Next transformation"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Morphing Gold LayoutId Pill Indicator Track */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-4 sm:mt-6">
          {images.map((_, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to case ${idx + 1}`}
                className="relative h-6 flex items-center justify-center px-0.5 sm:px-1 focus:outline-none cursor-pointer group"
              >
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive ? 'w-7 sm:w-8' : 'w-2 bg-white/25 group-hover:bg-white/45'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeGalleryPill"
                      className="w-full h-full rounded-full bg-gradient-to-r from-[#F5C542] via-[#FFD700] to-[#E5A823] shadow-[0_0_12px_rgba(245,197,66,0.85)]"
                      transition={springTransition}
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Counter & Instruction Line */}
        <div className="text-center mt-2.5">
          <span className="text-xs text-slate-400 font-medium tracking-wide">
            Case {currentIndex + 1} of {images.length} • Swipe or click arrows to explore
          </span>
        </div>
      </div>

      {/* Shared-Element Lightbox Modal with Keyboard Navigation */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#071D3D]/95 backdrop-blur-xl p-4 sm:p-6"
            onClick={() => setIsLightboxOpen(false)}
          >
            {/* Modal Header Bar */}
            <div className="absolute top-4 left-0 right-0 px-4 sm:px-8 flex items-center justify-between text-white z-60 pointer-events-none">
              <div className="flex items-center gap-2 bg-[#0B2A56]/90 px-4 py-2 rounded-full border border-white/15 backdrop-blur-md pointer-events-auto shadow-lg">
                <Sparkles className="w-4 h-4 text-[#F5C542]" />
                <span className="text-xs sm:text-sm font-semibold text-slate-100">
                  Patient Transformation {currentIndex + 1} of {images.length}
                </span>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsLightboxOpen(false);
                }}
                className="p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-[#F5C542] text-white hover:text-[#071D3D] border border-white/20 hover:border-[#F5C542] transition-colors cursor-pointer pointer-events-auto focus:outline-none shadow-lg"
                aria-label="Close modal (Esc)"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>

            {/* Modal Left Arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevSlide();
              }}
              className="absolute left-2 sm:left-8 z-60 p-3 sm:p-3.5 rounded-full bg-[#0B2A56]/90 hover:bg-[#F5C542] text-white hover:text-[#071D3D] border border-white/20 hover:border-[#F5C542] backdrop-blur-md transition-all cursor-pointer focus:outline-none shadow-xl transform hover:scale-110 active:scale-95"
              aria-label="Previous case (Left Arrow)"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Modal Card with layoutId */}
            <motion.div
              layoutId={`gallery-card-${currentIndex}`}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[82vh] rounded-3xl overflow-hidden border-2 border-[#F5C542]/60 shadow-[0_25px_60px_rgba(0,0,0,0.8),0_0_40px_rgba(245,197,66,0.3)] bg-[#071D3D] flex items-center justify-center"
              transition={springTransition}
            >
              <img
                src={images[currentIndex]}
                alt={`Smile Transformation Case ${currentIndex + 1}`}
                className="w-auto max-h-[82vh] max-w-[90vw] object-contain sm:object-cover object-top select-none"
              />

              {/* Bottom Subtle Overlay */}
              <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4 bg-gradient-to-t from-[#071D3D]/95 via-[#071D3D]/60 to-transparent flex flex-wrap items-center justify-between gap-2 text-white pointer-events-none">
                <span className="text-xs sm:text-sm font-medium text-slate-200">
                  Case #{String(currentIndex + 1).padStart(2, '0')} • Ardent Smiles
                </span>
                <span className="text-[11px] sm:text-xs text-[#F5C542] font-semibold tracking-wider uppercase bg-[#071D3D]/60 px-2.5 py-0.5 rounded-full border border-[#F5C542]/30">
                  Press Esc to Close
                </span>
              </div>
            </motion.div>

            {/* Modal Right Arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextSlide();
              }}
              className="absolute right-2 sm:right-8 z-60 p-3 sm:p-3.5 rounded-full bg-[#0B2A56]/90 hover:bg-[#F5C542] text-white hover:text-[#071D3D] border border-white/20 hover:border-[#F5C542] backdrop-blur-md transition-all cursor-pointer focus:outline-none shadow-xl transform hover:scale-110 active:scale-95"
              aria-label="Next case (Right Arrow)"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
