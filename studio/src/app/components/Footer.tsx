import { Mail, MapPin, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SERVICES_LIST, STUDIO_INFO } from '../../lib/studioData';

interface FooterProps {
  onNavigateService?: (service: string) => void;
  onNavigateHome?: (section?: string) => void;
}

export default function Footer({ onNavigateService, onNavigateHome }: FooterProps) {
  const navigate = useNavigate();

  const companyLinks = [
    { label: 'Home', section: 'hero' },
    { label: 'About Us', section: 'about' },
    { label: 'Portfolio', section: 'portfolio' },
    { label: 'Services', section: 'services' },
    { label: 'Contact', section: 'contact' },
  ];

  const featuredServices = SERVICES_LIST.slice(0, 5);

  return (
    <footer className="bg-[#241D1A] text-[#D8CEC4] py-14 border-t border-[#3A302B]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="text-2xl font-serif font-bold text-white mb-3">
              {STUDIO_INFO.shortName}
            </div>
            <p className="text-sm mb-5 leading-relaxed text-[#D8CEC4]/90">
              Capturing your most precious memories with fine-art storytelling and timeless passion.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${STUDIO_INFO.phone}`}
                className="w-10 h-10 bg-[#322925] text-[#B98235] rounded-full flex items-center justify-center hover:bg-[#B98235] hover:text-white transition-colors"
                aria-label={`Call ${STUDIO_INFO.phone}`}
              >
                <Phone size={17} />
              </a>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="w-10 h-10 bg-[#322925] text-[#B98235] rounded-full flex items-center justify-center hover:bg-[#B98235] hover:text-white transition-colors"
                aria-label={`Email ${STUDIO_INFO.email}`}
              >
                <Mail size={17} />
              </a>
              <a
                href={STUDIO_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#322925] text-[#B98235] rounded-full flex items-center justify-center hover:bg-[#B98235] hover:text-white transition-colors"
                aria-label="Open location in Google Maps"
              >
                <MapPin size={17} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2.5">
              {featuredServices.map((service) => (
                <li key={service}>
                  <button
                    type="button"
                    onClick={() => onNavigateService?.(service)}
                    className="text-sm text-[#D8CEC4] hover:text-[#B98235] transition-colors cursor-pointer"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-serif font-semibold text-white mb-4">Explore</h4>
            <ul className="space-y-2.5">
              {companyLinks.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onNavigateHome?.(item.section)}
                    className="text-sm text-[#D8CEC4] hover:text-[#B98235] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Details */}
          <div>
            <h4 className="font-serif font-semibold text-white mb-4">Studio Info</h4>
            <ul className="space-y-2.5 text-sm text-[#D8CEC4]/90">
              <li>{STUDIO_INFO.hours}</li>
              <li>
                <a href={`tel:${STUDIO_INFO.phone}`} className="hover:text-[#B98235] transition-colors">
                  Phone: {STUDIO_INFO.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${STUDIO_INFO.email}`} className="hover:text-[#B98235] transition-colors">
                  {STUDIO_INFO.email}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="text-sm text-[#E8CFA8] hover:text-[#B98235] transition-colors cursor-pointer"
                >
                  Admin Portal →
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 border-t border-[#3A302B] flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#D8CEC4]/75">
          <p>© {new Date().getFullYear()} {STUDIO_INFO.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <button
              type="button"
              onClick={() => onNavigateHome?.('location')}
              className="hover:text-[#B98235] transition-colors cursor-pointer"
            >
              Location
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome?.('contact')}
              className="hover:text-[#B98235] transition-colors cursor-pointer"
            >
              Book Session
            </button>
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="hover:text-[#B98235] transition-colors cursor-pointer"
            >
              Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
