import { Link } from 'react-router-dom';
import { AtSign, Phone, MapPin } from 'lucide-react';
import { siteConfig } from '../../config/site';
import logo from '../../assets/images/logo.png';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-surface/50">
      <div className="section-container py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <img src={logo} alt="Yash Turf logo" className="h-9 w-9 rounded-full object-cover" />
              <span className="font-bold text-lg text-white">
                Yash <span className="text-primary">Turf</span>
              </span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed">
              Premium cricket turf booking — simple, fast, and reliable.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-white/50">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/venue" className="hover:text-primary transition-colors">Venue</Link></li>
              <li><Link to="/book" className="hover:text-primary transition-colors">Book Now</Link></li>
              <li><Link to="/profile" className="hover:text-primary transition-colors">My Bookings</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Contact</h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>{siteConfig.address.full}</span>
              </li>
              <li>
                <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Phone className="h-4 w-4 text-primary shrink-0" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Follow Us</h4>
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-primary transition-colors"
            >
              <AtSign className="h-4 w-4 text-primary" />
              {siteConfig.instagramHandle}
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 text-center text-xs text-white/30">
          © {new Date().getFullYear()} Yash Turf. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
