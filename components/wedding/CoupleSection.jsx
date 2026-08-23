import Image from "next/image";
import { weddingData } from "@/data/wedding";
import SectionTitle from "@/components/ui/SectionTitle";
import AnimatedSection from "@/components/ui/AnimatedSection";
import DecorativeElement from "@/components/ui/DecorativeElement";

function PersonCard({ data, title, delay }) {
  return (
    <AnimatedSection animation="fade-up" delay={delay} className="flex flex-col items-center text-center">
      <div className="relative w-48 h-64 md:w-64 md:h-80 mb-8 rounded-t-full overflow-hidden border-4 border-accent shadow-xl">
        <Image
          src={data.photo}
          alt={data.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 192px, 256px"
        />
      </div>
      <p className="text-sm tracking-[0.2em] uppercase text-primary mb-2">
        {title}
      </p>
      <h3 className="font-serif text-3xl md:text-4xl mb-4 text-text">
        {data.name}
      </h3>
      <div className="space-y-1 text-sm text-text/70 italic">
        <p>Child of</p>
        <p>{data.fatherName}</p>
        <p>&amp; {data.motherName}</p>
      </div>
    </AnimatedSection>
  );
}

export default function CoupleSection() {
  return (
    <section className="py-24 px-4 bg-[#3d0d13bf]/85 backdrop-blur-md overflow-hidden relative">
      <DecorativeElement />
      
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <SectionTitle 
            title="The Happy Couple" 
            subtitle="Meet" 
          />
        </AnimatedSection>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 items-center relative">
          <PersonCard data={weddingData.bride} title="The Bride" delay={100} />
          
          <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-16 h-16 bg-[#3d0d13bf]/85 backdrop-blur-md rounded-full items-center justify-center border border-accent text-primary font-serif text-3xl italic shadow-md">
            &amp;
          </div>

          <div className="md:hidden flex justify-center text-primary font-serif text-4xl italic my-[-2rem]">
            &amp;
          </div>

          <PersonCard data={weddingData.groom} title="The Groom" delay={300} />
        </div>
      </div>
    </section>
  );
}
