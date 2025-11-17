import saudiImage from "@/assets/case-study-saudi.jpg";
import hotelImage from "@/assets/case-study-hotel.jpg";
import fashionImage from "@/assets/case-study-fashion.jpg";

const CaseStudiesSection = () => {
  const caseStudies = [
    {
      title: "Visit Saudi",
      description: "Series of videos and photo stories that generated high audience interest in traveling to Saudi Arabia. Focused on atmosphere, cultural details, and showing new districts and experiences.",
      image: saudiImage
    },
    {
      title: "Luxury Hotels",
      subtitle: "Four Seasons / One&Only",
      description: "Visual storytelling showcasing hotel design, atmosphere, service details, and location highlights. Delivered through cinematic Reels and warm lifestyle photography.",
      image: hotelImage
    },
    {
      title: "Fashion Brands",
      subtitle: "H&M / Massimo Dutti / Farfetch",
      description: "Warm lifestyle-driven stories presenting clothing in natural contexts, emphasizing European mood, textures, color, and emotional resonance.",
      image: fashionImage
    }
  ];

  return (
    <section className="section-padding">
      <div className="container-narrow">
        <h2 className="text-4xl md:text-5xl font-serif font-light mb-16 text-center">
          Case Studies
        </h2>
        
        <div className="space-y-16 lg:space-y-24">
          {caseStudies.map((study, index) => (
            <div 
              key={index}
              className={`grid md:grid-cols-2 gap-8 lg:gap-12 items-center ${
                index % 2 === 1 ? 'md:grid-flow-dense' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'md:col-start-2' : ''}>
                <div className="aspect-[3/2] overflow-hidden rounded-lg border border-border">
                  <img 
                    src={study.image} 
                    alt={study.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              <div className={`space-y-4 ${index % 2 === 1 ? 'md:col-start-1 md:row-start-1' : ''}`}>
                <div>
                  <h3 className="text-2xl md:text-3xl font-serif mb-2">
                    {study.title}
                  </h3>
                  {study.subtitle && (
                    <p className="text-muted-foreground font-light">
                      {study.subtitle}
                    </p>
                  )}
                </div>
                <p className="text-foreground/90 leading-relaxed">
                  {study.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
