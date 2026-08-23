import { weddingData } from "@/data/wedding";

export default function RSVP() {
  const { rsvp } = weddingData;

  if (!rsvp.required) return null;

  // Format the WhatsApp message
  const message = encodeURIComponent(`Hi ${rsvp.contactName}, I would like to RSVP for the wedding of ${weddingData.bride.name} & ${weddingData.groom.name}.`);
  const whatsappUrl = `https://wa.me/${rsvp.whatsappNumber}?text=${message}`;

  return (
    <section className="py-24 px-6 relative flex flex-col items-center border-t border-border">
      <div className="max-w-xl mx-auto text-center w-full fade-up bg-[#3d0d13bf]/85 backdrop-blur-md p-8 md:p-12">
        <p className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-muted mb-4 font-sans">
          Kindly Reply
        </p>
        <h2 className="font-serif text-4xl md:text-5xl text-text mb-8">
          Will you join us?
        </h2>
        
        <p className="text-sm md:text-base text-text/80 leading-relaxed font-sans font-light mb-8 max-w-md mx-auto">
          Your presence will make our celebration complete. Kindly let us know if you can attend by {rsvp.responseDeadline || "the deadline"}.
        </p>

        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-10 py-4 border border-text text-xs uppercase tracking-[0.2em] font-sans hover:bg-text hover:text-background transition-colors duration-300"
        >
          RSVP via WhatsApp
        </a>
      </div>
    </section>
  );
}
