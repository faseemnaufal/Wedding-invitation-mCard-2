"use client";

import { useState } from "react";
import { weddingData } from "@/data/wedding";

export default function Gallery() {
  const images = [...weddingData.media.preWeddingPhotos, ...weddingData.media.weddingPhotos];
  const [selectedIndex, setSelectedIndex] = useState(null);

  if (images.length === 0) return null;

  const openLightbox = (index) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);
  
  const showPrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };
  
  const showNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto bg-[#3d0d13bf]/85 backdrop-blur-md p-8 md:p-12">
        <div className="text-center mb-16 fade-up">
          <p className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-muted mb-4 font-sans">
            Captured Memories
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-text">
            Moments
          </h2>
        </div>

        {/* Asymmetric Grid */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 fade-up">
          {/* Column 1 */}
          <div className="flex flex-col gap-4 md:gap-6 md:w-1/2">
            {images[0] && (
              <div onClick={() => openLightbox(0)} className="w-full aspect-[3/4] cursor-pointer overflow-hidden group">
                <img src={images[0]} alt="Gallery 1" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              </div>
            )}
            <div className="flex gap-4 md:gap-6">
              {images[1] && (
                <div onClick={() => openLightbox(1)} className="w-1/2 aspect-[4/5] cursor-pointer overflow-hidden group">
                  <img src={images[1]} alt="Gallery 2" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                </div>
              )}
              {images[2] && (
                <div onClick={() => openLightbox(2)} className="w-1/2 aspect-[4/5] cursor-pointer overflow-hidden group">
                  <img src={images[2]} alt="Gallery 3" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                </div>
              )}
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-4 md:gap-6 md:w-1/2">
            <div className="flex gap-4 md:gap-6">
              {images[3] && (
                <div onClick={() => openLightbox(3)} className="w-1/2 aspect-[4/5] cursor-pointer overflow-hidden group">
                  <img src={images[3]} alt="Gallery 4" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                </div>
              )}
              {images[4] && (
                <div onClick={() => openLightbox(4)} className="w-1/2 aspect-[4/5] cursor-pointer overflow-hidden group">
                  <img src={images[4]} alt="Gallery 5" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                </div>
              )}
            </div>
            {images[5] && (
              <div onClick={() => openLightbox(5)} className="w-full aspect-[4/3] md:aspect-[3/4] cursor-pointer overflow-hidden group">
                <img src={images[5]} alt="Gallery 6" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center fade-in"
          onClick={closeLightbox}
        >
          {/* Top Bar */}
          <div className="absolute top-0 inset-x-0 p-6 flex justify-between items-center text-white/70">
            <span className="font-sans text-xs tracking-[0.2em] uppercase">
              {String(selectedIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>
            <button 
              className="text-xs uppercase tracking-[0.2em] hover:text-white transition-colors"
              onClick={closeLightbox}
              aria-label="Close gallery"
            >
              Close
            </button>
          </div>

          {/* Navigation */}
          <button 
            className="absolute left-4 top-1/2 -translate-y-1/2 p-4 text-white/50 hover:text-white transition-colors z-10"
            onClick={showPrev}
            aria-label="Previous image"
          >
            <span className="text-2xl font-light">&lt;</span>
          </button>

          <div className="relative w-full max-w-5xl h-[75vh] px-16 flex items-center justify-center">
            <img
              src={images[selectedIndex]}
              alt={`Fullscreen gallery image ${selectedIndex + 1}`}
              className="max-w-full max-h-full object-contain scale-in"
            />
          </div>

          <button 
            className="absolute right-4 top-1/2 -translate-y-1/2 p-4 text-white/50 hover:text-white transition-colors z-10"
            onClick={showNext}
            aria-label="Next image"
          >
            <span className="text-2xl font-light">&gt;</span>
          </button>
        </div>
      )}
    </section>
  );
}
