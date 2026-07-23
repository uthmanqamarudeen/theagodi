import React from 'react';
import PageTransition from '../components/PageTransition';
import SectionReveal from '../components/SectionReveal';

const facilities = [
  {
    id: "pool",
    title: "Outdoor Pool and Sundeck",
    description: "Our 25-metre outdoor pool is surrounded by lush tropical landscaping and open-air sun loungers. Pool service is available from 7am to 8pm. Towels provided. Pool exclusively for hotel guests.",
    image: "/images/pool.png",
    layout: "left"
  },
  {
    id: "spa",
    title: "The Agodi Spa",
    description: "A full-service sanctuary offering traditional Nigerian wellness therapies alongside contemporary spa treatments. Services include massage therapy, body wraps, facials, manicure and pedicure, and steam therapy. Open 9am to 8pm daily. Advance booking recommended.",
    image: "/images/spa.png",
    layout: "right"
  },
  {
    id: "fitness",
    title: "Fitness Centre",
    description: "A fully equipped 24-hour gym featuring cardio machines, free weights, resistance equipment, and a stretching zone. Personal training sessions available on request. Complimentary for all hotel guests.",
    image: "/images/fitness_centre.png",
    layout: "left"
  },
  {
    id: "conference",
    title: "Conference and Events Centre",
    description: "Three flexible conference rooms accommodating 10 to 150 delegates. Full AV equipment, high-speed WiFi, dedicated event coordinator, and customisable catering packages available. Contact our events team for proposals.",
    image: "/images/conference.png",
    layout: "right"
  }
];

const Facilities = () => {
  return (
    <PageTransition>
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto w-full">
        <SectionReveal className="text-center mb-24">
          <h1 className="font-display text-5xl md:text-6xl text-deep-emerald mb-6">Facilities</h1>
          <p className="text-text-muted text-lg font-body max-w-2xl mx-auto leading-relaxed">
            Curated spaces designed for relaxation, wellness, and successful gatherings.
          </p>
        </SectionReveal>

        <div className="space-y-32">
          {facilities.map((facility, idx) => (
            <div 
              key={facility.id} 
              className={`flex flex-col ${facility.layout === 'right' ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}
            >
              <SectionReveal className="w-full lg:w-1/2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
                  <img 
                    loading="lazy" decoding="async"
                    src={facility.image} 
                    alt={facility.title} 
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </SectionReveal>
              
              <SectionReveal delay={0.2} className="w-full lg:w-1/2">
                <h2 className="font-display text-4xl text-deep-emerald mb-6">{facility.title}</h2>
                <p className="text-text-dark font-body text-lg leading-relaxed mb-8">
                  {facility.description}
                </p>
                <div className="w-16 h-1 bg-champagne-gold"></div>
              </SectionReveal>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};

export default Facilities;
