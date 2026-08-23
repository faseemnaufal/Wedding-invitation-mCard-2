"use client";

import { useState } from "react";
import OpeningScreen from "@/components/wedding/OpeningScreen";
import Hero from "@/components/wedding/Hero";
import Countdown from "@/components/wedding/Countdown";
import WeddingDetails from "@/components/wedding/WeddingDetails";
import StorySection from "@/components/wedding/StorySection";
import Gallery from "@/components/wedding/Gallery";
import EventsTimeline from "@/components/wedding/EventsTimeline";
import SaveTheDate from "@/components/wedding/SaveTheDate";
import DressCode from "@/components/wedding/DressCode";
import RSVP from "@/components/wedding/RSVP";
import FinalThankYou from "@/components/wedding/FinalThankYou";
import MusicPlayer from "@/components/wedding/MusicPlayer";
import FloatingNav from "@/components/ui/FloatingNav";
import { weddingData } from "@/data/wedding";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main
      className="min-h-[100svh] overflow-x-hidden relative"
      style={{ backgroundColor: "var(--burg-deep)" }}
    >
      {/* Opening screen overlay */}
      {!isOpen && <OpeningScreen onOpen={() => setIsOpen(true)} />}

      {/* Main invitation content */}
      <div
        className="w-full max-w-[100vw] relative"
        style={{
          opacity: isOpen ? 1 : 0,
          transition: "opacity 0.8s ease-out",
          pointerEvents: isOpen ? "auto" : "none",
        }}
      >
        {isOpen && (
          <>
            <FloatingNav />
            <MusicPlayer />
            <div className="flex flex-col w-full relative">
              <div id="home">
                <Hero />
              </div>
              <Countdown />
              <div id="story">
                <StorySection />
              </div>
              <div id="events">
                <EventsTimeline />
              </div>
              <div id="gallery">
                <Gallery />
              </div>
              <SaveTheDate />
              <WeddingDetails />
              <DressCode />
              <div id="rsvp">
                <RSVP />
              </div>
              <FinalThankYou />
            </div>
          </>
        )}
      </div>
    </main>
  );
}
