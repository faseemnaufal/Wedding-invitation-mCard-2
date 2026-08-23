import { weddingData } from "@/data/wedding";
import SectionTitle from "@/components/ui/SectionTitle";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function VideoSection() {
  const { weddingVideo } = weddingData.media;

  if (!weddingVideo) return null;

  return (
    <section className="py-24 px-4 bg-[#3d0d13bf]/85 backdrop-blur-md border-y border-accent/30">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <SectionTitle title="Our Film" subtitle="A Glimpse" />
        </AnimatedSection>
        
        <AnimatedSection delay={200} className="mt-12">
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-accent/50 bg-black">
            <iframe
              src={weddingVideo}
              title="Wedding Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            ></iframe>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
