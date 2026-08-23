import { weddingData } from "@/data/wedding";

export default function EventsTimeline() {
  const { events } = weddingData;

  if (!events || events.length === 0) return null;

  return (
    <section className="py-24 px-6 relative flex flex-col items-center">
      <div className="max-w-xl mx-auto w-full bg-[#3d0d13bf]/85 backdrop-blur-md p-8 md:p-12">
        {/* Title */}
        <div className="text-center mb-20 fade-up">
          <p className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-muted mb-4 font-sans">
            Join Us
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-text">
            The Celebration
          </h2>
        </div>

        {/* Events List */}
        <div className="space-y-12 w-full">
          {events.map((event, index) => {
            // Format date if needed
            let formattedDate = event.date;
            try {
              const d = new Date(event.date);
              if (!isNaN(d)) {
                formattedDate = d.toLocaleDateString('en-GB', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric'
                }).toUpperCase();
              }
            } catch(e) {}

            return (
              <div 
                key={index} 
                className="flex items-start fade-up border-t border-border pt-8"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="font-serif text-3xl md:text-4xl text-accent w-16 shrink-0 mt-1">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div className="flex-grow flex flex-col">
                  <h3 className="font-sans text-xs md:text-sm uppercase tracking-[0.2em] font-medium text-text mb-4">
                    {event.title}
                  </h3>
                  <div className="space-y-1 font-sans text-xs tracking-widest text-muted uppercase">
                    <p>{formattedDate}</p>
                    <p>{event.time}</p>
                    <p className="mt-2 text-text">{event.venue}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
