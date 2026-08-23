import { weddingData } from "@/data/wedding";

export default function DressCode() {
  const { dressCode } = weddingData;

  if (!dressCode?.enabled) return null;

  return (
    <section className="py-24 px-6 relative flex flex-col items-center">
      <div className="max-w-xl mx-auto w-full text-center bg-[#3d0d13bf]/85 backdrop-blur-md p-8 md:p-12">
        <div className="fade-up">
          <p className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-muted mb-4 font-sans">
            What to wear
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-text mb-6">
            Dress Code
          </h2>
          <p className="font-serif italic text-2xl text-accent mb-4">
            {dressCode.title}
          </p>
          <p className="text-sm md:text-base text-text/80 leading-relaxed font-sans font-light">
            {dressCode.description}
          </p>
          
          {dressCode.image && (
            <div className="mt-12 w-full aspect-[4/5] max-w-sm mx-auto overflow-hidden">
              <img 
                src={dressCode.image} 
                alt="Dress Code Inspiration" 
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
