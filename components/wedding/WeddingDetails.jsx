import { weddingData } from "@/data/wedding";

export default function WeddingDetails() {
  const { venue } = weddingData;

  // Use the new venue object from weddingData, or fallback to older wedding object if not fully migrated
  const venueName = venue?.name || weddingData.wedding.venueName;
  const venueAddress = venue?.address || weddingData.wedding.venueAddress;
  const googleMapsUrl = venue?.googleMapsUrl || weddingData.wedding.googleMapsUrl;
  
  // Use a fallback image if venue.image is empty
  const venueImage = venue?.image || "https://img.magnific.com/premium-vector/colorful-hotel-vector-illustration-cartoon-style_1322553-52013.jpg?semt=ais_hybrid&w=740&q=80";

  return (
    <section className="py-24 px-6 relative flex flex-col items-center">
      <div className="max-w-4xl mx-auto w-full text-center bg-[#3d0d13bf]/85 backdrop-blur-md p-8 md:p-12">
        
        <div className="fade-up mb-16">
          <p className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-muted mb-4 font-sans">
            The Setting
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-text">
            The Venue
          </h2>
        </div>

        <div className="w-full aspect-[4/3] md:aspect-[21/9] overflow-hidden mb-12 fade-up relative">
          <img 
            src={venueImage} 
            alt="Venue" 
            className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105 filter grayscale-[20%]"
          />
        </div>

        <div className="fade-up flex flex-col items-center space-y-6">
          <h3 className="font-serif text-3xl text-text">{venueName}</h3>
          <p className="text-sm font-sans tracking-[0.2em] text-muted uppercase">
            {venueAddress}
          </p>

          <a 
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block px-8 py-3 border border-text text-xs uppercase tracking-[0.2em] font-sans hover:bg-text hover:text-background transition-colors duration-300"
          >
            Get Directions
          </a>
        </div>

      </div>
    </section>
  );
}
