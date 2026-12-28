import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { buildWhatsAppReservationUrl } from '../utils/booking';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-near-black text-warm-ivory pt-20 pb-6">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Col 1 */}
          <div>
            <h2 className="font-display text-3xl text-champagne-gold mb-4">{siteConfig.hotelName}</h2>
            <p className="italic text-champagne-gold mb-4">&ldquo;{siteConfig.tagline}&rdquo;</p>
            <p className="text-sm text-text-muted leading-relaxed">
              5-star boutique luxury. <br />
              Agodi GRA, Ibadan. <br />
              Est. 2009.
            </p>
          </div>

          {/* Col 2 */}
          <div>
            <h3 className="text-champagne-gold tracking-widest uppercase mb-6 text-sm">Explore</h3>
            <ul className="space-y-3 text-sm text-text-muted">
              <li><Link to="/" className="hover:text-champagne-gold transition-colors">Home</Link></li>
              <li><Link to="/rooms" className="hover:text-champagne-gold transition-colors">Rooms &amp; Suites</Link></li>
              <li><Link to="/dining" className="hover:text-champagne-gold transition-colors">Dining</Link></li>
              <li><Link to="/facilities" className="hover:text-champagne-gold transition-colors">Facilities</Link></li>
              <li><Link to="/gallery" className="hover:text-champagne-gold transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-champagne-gold transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h3 className="text-champagne-gold tracking-widest uppercase mb-6 text-sm">Our Facilities</h3>
            <ul className="space-y-3 text-sm text-text-muted">
              <li><Link to="/facilities" className="hover:text-champagne-gold transition-colors">Pool and Spa</Link></li>
              <li><Link to="/dining" className="hover:text-champagne-gold transition-colors">Fine Dining</Link></li>
              <li><Link to="/dining" className="hover:text-champagne-gold transition-colors">Rooftop Bar</Link></li>
              <li><Link to="/facilities" className="hover:text-champagne-gold transition-colors">Conference Centre</Link></li>
              <li><Link to="/facilities" className="hover:text-champagne-gold transition-colors">Fitness Centre</Link></li>
              <li><Link to="/dining" className="hover:text-champagne-gold transition-colors">Private Dining</Link></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h3 className="text-champagne-gold tracking-widest uppercase mb-6 text-sm">Contact</h3>
            <ul className="space-y-4 text-sm text-text-muted">
              <li>
                {siteConfig.phones.map((phone) => (
                  <a key={phone.href} href={phone.href} className="block hover:text-champagne-gold transition-colors">
                    {phone.display}
                  </a>
                ))}
              </li>
              <li>
                <a href={`mailto:${siteConfig.reservationsEmail}`} className="block hover:text-champagne-gold transition-colors">
                  {siteConfig.reservationsEmail}
                </a>
                <a href={`mailto:${siteConfig.infoEmail}`} className="block hover:text-champagne-gold transition-colors">
                  {siteConfig.infoEmail}
                </a>
              </li>
              <li className="leading-relaxed">
                3 Agodi Gardens Road,<br />
                Agodi GRA, Ibadan<br />
                Oyo State, Nigeria
              </li>
              <li>
                <a
                  href={buildWhatsAppReservationUrl(null)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-champagne-gold hover:underline"
                >
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-champagne-gold/20 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-muted">
          <p>&copy; {currentYear} {siteConfig.fullTitle}. All rights reserved.</p>
          <p className="tracking-widest uppercase">5 Stars | Ibadan, Nigeria</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
