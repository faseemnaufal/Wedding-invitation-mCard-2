import { weddingData } from "@/data/wedding";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function QuoteSection() {
  const { specialQuote } = weddingData;

  if (!specialQuote) return null;

  return (
    <section className="py-24 px-4 bg-[#3d0d13bf]/85 backdrop-blur-md relative overflow-hidden flex justify-center text-center">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <AnimatedSection className="max-w-2xl px-4 py-12">
        <h2 className="font-serif text-3xl md:text-4xl leading-relaxed text-text">
          &ldquo;{specialQuote}&rdquo;
        </h2>
      </AnimatedSection>
      
      <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
    </section>
  );
}
