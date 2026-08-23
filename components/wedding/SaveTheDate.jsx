import { weddingData } from "@/data/wedding";

export default function SaveTheDate() {
  const dateObj = new Date(weddingData.wedding.date);
  const formattedDate = dateObj.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit'
  }).replace(/\//g, ' . ');

  return (
    <section className="py-32 px-6 relative flex flex-col items-center border-t border-border">
      <div className="text-center fade-up bg-[#3d0d13bf]/85 backdrop-blur-md p-8 md:p-12 w-full max-w-2xl">
        <h2 className="font-sans text-[10px] md:text-xs tracking-[0.4em] uppercase text-muted mb-8">
          Save The Date
        </h2>
        <p className="font-serif text-5xl md:text-7xl text-text tracking-widest mb-12">
          {formattedDate}
        </p>
        <a 
          href="#" 
          onClick={(e) => {
            e.preventDefault();
            // Google Calendar link generation logic would go here
            alert("Calendar integration to be implemented");
          }}
          className="inline-block px-8 py-3 border border-border text-xs uppercase tracking-[0.2em] font-sans hover:bg-border/20 transition-colors"
        >
          Add to Calendar
        </a>
      </div>
    </section>
  );
}
