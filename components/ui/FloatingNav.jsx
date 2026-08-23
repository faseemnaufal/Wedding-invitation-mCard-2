"use client";

import { useState, useEffect } from "react";
import { weddingData } from "@/data/wedding";

export default function FloatingNav() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show nav after scrolling past the first screen (hero)
      if (window.scrollY > window.innerHeight * 0.8) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 fade-in">
      <nav className="glass px-6 py-3 rounded-full flex items-center gap-6 shadow-xl border border-[var(--border)]">
        <a href="#story" className="text-[11px] uppercase tracking-widest text-text font-sans font-medium hover:text-accent transition-colors">Story</a>
        <a href="#events" className="text-[11px] uppercase tracking-widest text-text font-sans font-medium hover:text-accent transition-colors">Events</a>
        <a href="#gallery" className="text-[11px] uppercase tracking-widest text-text font-sans font-medium hover:text-accent transition-colors">Gallery</a>
        {weddingData.rsvp.required && (
          <a href="#rsvp" className="text-[11px] uppercase tracking-widest text-text font-sans font-medium hover:text-accent transition-colors">RSVP</a>
        )}
      </nav>
    </div>
  );
}
