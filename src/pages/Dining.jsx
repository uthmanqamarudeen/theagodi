import React from 'react';
import { useNavigate } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import SectionReveal from '../components/SectionReveal';

const Dining = () => {
  const navigate = useNavigate();

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] w-full mt-20">
        <img 
          src="/images/dining.png"
          alt="Dining at The Agodi Grand" 
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <SectionReveal>
            <h1 className="font-display text-5xl md:text-7xl text-warm-ivory tracking-wide">
              Dining at The Agodi Grand
            </h1>
          </SectionReveal>
        </div>
      </section>

      {/* Section 1: The Pavilion Restaurant */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <SectionReveal className="w-full lg:w-1/2">
            <div className="relative aspect-square overflow-hidden rounded-3xl shadow-2xl">
              <img 
                loading="lazy" decoding="async"
                src="/images/fine_dining_food.png"
                alt="The Pavilion Restaurant" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </SectionReveal>
          <div className="w-full lg:w-1/2">
            <SectionReveal delay={0.2}>
              <h2 className="font-display text-4xl md:text-5xl text-deep-emerald mb-6">The Pavilion Restaurant</h2>
              <p className="text-text-dark font-body text-lg leading-relaxed mb-8">
                Open daily for breakfast (6:30am–10:30am), lunch (12pm–3pm), and dinner (6pm–10:30pm). Our head chef crafts menus that celebrate Nigerian culinary heritage through a contemporary lens, complemented by a curated selection of Continental dishes and an extensive wine list.
              </p>
              <div className="bg-warm-ivory rounded-2xl p-6 border-l-4 border-champagne-gold">
                <p className="text-sm tracking-widest uppercase text-text-muted mb-2">Dress Code: Smart Casual</p>
                <p className="text-sm tracking-widest uppercase text-text-muted">Reservation Recommended</p>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Section 2: Agodi Rooftop Bar */}
      <section className="py-24 px-6 bg-deep-emerald text-warm-ivory">
        <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/2">
            <SectionReveal>
              <h2 className="font-display text-4xl md:text-5xl text-champagne-gold mb-6">Agodi Rooftop Bar</h2>
              <p className="text-warm-ivory/80 font-body text-lg leading-relaxed mb-8">
                Open 5pm to midnight Sunday through Thursday, 5pm to 2am Friday and Saturday. Ibadan's most sophisticated rooftop venue offers artisan cocktails, premium spirits, and a wine selection curated by our sommelier. Live music every Friday from 8pm.
              </p>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="border border-champagne-gold text-champagne-gold px-8 py-3 rounded-full text-sm tracking-widest uppercase hover:bg-champagne-gold hover:text-deep-emerald transition-colors shadow-sm"
              >
                Reserve a Table
              </button>
            </SectionReveal>
          </div>
          <SectionReveal delay={0.2} className="w-full lg:w-1/2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
              <img 
                loading="lazy" decoding="async"
                src="/images/rooftop_bar.png"
                alt="Agodi Rooftop Bar" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Section 3: Private Dining Room */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <SectionReveal className="w-full lg:w-1/2">
            <div className="relative aspect-square overflow-hidden rounded-3xl shadow-2xl">
              <img 
                loading="lazy" decoding="async"
                src="/images/private_dining.png"
                alt="Private Dining Room" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </SectionReveal>
          <div className="w-full lg:w-1/2">
            <SectionReveal delay={0.2}>
              <h2 className="font-display text-4xl md:text-5xl text-deep-emerald mb-6">Private Dining Room</h2>
              <p className="text-text-dark font-body text-lg leading-relaxed mb-8">
                Accommodating up to 12 guests, our Private Dining Room is available for business dinners, intimate celebrations, product launches, and special occasions. Our culinary team designs bespoke menus in advance consultation with the host.
              </p>
              <p className="text-sm font-semibold text-text-muted italic">
                Available by reservation only — minimum 48 hours notice required.
              </p>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Reservation CTA Banner */}
      <section className="bg-champagne-gold py-16 px-6 text-center">
        <SectionReveal>
          <h2 className="font-display text-4xl text-deep-emerald mb-6">Make a Dining Reservation</h2>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="bg-deep-emerald text-champagne-gold px-10 py-4 rounded-full shadow-md text-sm tracking-widest uppercase hover:bg-near-black transition-colors"
          >
            Contact Reservations Team
          </button>
        </SectionReveal>
      </section>
    </PageTransition>
  );
};

export default Dining;
