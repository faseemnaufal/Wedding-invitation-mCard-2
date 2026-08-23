import { weddingData } from "@/data/wedding";

export default function FinalThankYou() {
  const dateObj = new Date(weddingData.wedding.date);
  const formattedDate = dateObj.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit'
  }).replace(/\//g, ' . ');

  return (
    <section className="relative w-full h-[80svh] min-h-[500px] flex items-center justify-center text-center text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={weddingData.media.mainPhoto}
          alt="Thank you background"
          className="w-full h-full object-cover filter grayscale-[20%]"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 w-full px-6 flex flex-col items-center fade-up">
        <p className="text-[10px] md:text-xs tracking-[0.4em] uppercase font-sans mb-8 opacity-80">
          Save The Date
        </p>
        <p className="font-serif text-5xl md:text-6xl tracking-widest mb-16 text-white/90">
          {formattedDate}
        </p>
        
        <p className="text-xs md:text-sm tracking-[0.2em] font-sans uppercase mb-6 opacity-80 max-w-sm leading-relaxed">
          Thank you for being part of our special day.
        </p>
        <p className="font-serif italic text-2xl md:text-3xl text-accent">
          With love,
        </p>
        <h3 className="font-serif text-3xl md:text-4xl mt-4">
          {weddingData.bride.name} &amp; {weddingData.groom.name}
        </h3>
      </div>
    </section>
  );
}
