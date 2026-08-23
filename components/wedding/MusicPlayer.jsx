"use client";

import { useState, useRef, useEffect } from "react";
import { weddingData } from "@/data/wedding";

export default function MusicPlayer() {
  const { backgroundMusic } = weddingData.media;
  const [isMuted, setIsMuted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // This component only mounts after the user taps "Open Invitation"
    // so we have a valid user gesture — autoplay is allowed
    const playAudio = async () => {
      try {
        if (audioRef.current) {
          audioRef.current.volume = 0.6;
          await audioRef.current.play();
        }
      } catch (e) {
        // Autoplay blocked in some cases — user can tap the button
        console.warn("Autoplay blocked:", e);
      }
    };

    playAudio();

    const timer = setTimeout(() => setIsVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  if (!backgroundMusic) return null;

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  return (
    <>
      <audio ref={audioRef} src={backgroundMusic} loop />
      <button
        onClick={toggleMute}
        title={isMuted ? "Unmute music" : "Mute music"}
        className={`fixed top-6 right-6 z-50 w-10 h-10 flex items-center justify-center rounded-full border border-text/20 backdrop-blur-md bg-[#3d0d13bf]/85 text-text transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-8 pointer-events-none"
        } hover:bg-text hover:text-background`}
        aria-label={isMuted ? "Unmute background music" : "Mute background music"}
      >
        {isMuted ? (
          // Muted icon
          <span className="text-base font-serif leading-none">𝄻</span>
        ) : (
          // Playing — spinning note
          <span className="text-lg font-serif animate-[spin_5s_linear_infinite]">♪</span>
        )}
      </button>
    </>
  );
}
