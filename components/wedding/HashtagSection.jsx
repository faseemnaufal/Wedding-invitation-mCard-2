"use client";

import { useState } from "react";
import { weddingData } from "@/data/wedding";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { Copy, Check } from "lucide-react";

export default function HashtagSection() {
  const [copied, setCopied] = useState(false);
  const hashtag = weddingData.theme.hashtag;

  if (!hashtag) return null;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(hashtag);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <section className="py-20 px-4 bg-primary text-white text-center">
      <AnimatedSection>
        <p className="text-sm tracking-[0.3em] uppercase mb-4 opacity-90">
          Share the Love
        </p>
        <h3 className="font-serif text-4xl md:text-5xl mb-8">
          {hashtag}
        </h3>

        <button
          onClick={copyToClipboard}
          className="inline-flex items-center gap-2 px-6 py-3 border border-white/50 rounded-full hover:bg-white hover:text-primary transition-colors duration-300"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Copy Hashtag</span>
            </>
          )}
        </button>
      </AnimatedSection>
    </section>
  );
}
