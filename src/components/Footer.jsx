import React from "react";
import { Coffee, Mail, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-cafe-dark border-t border-cafe-border text-zinc-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 bg-cafe-amber/10 rounded-lg text-cafe-amber">
                <Coffee className="w-5 h-5" />
              </div>
              <span className="text-lg font-bold text-cafe-cream">AromaHour</span>
            </div>
            <p className="text-sm leading-relaxed">
              Serving organic, slow-brewed happiness and fresh artisanal pastries daily in a cozy, modern environment.
            </p>
            <div className="flex space-x-3 pt-2">
              <a href="https://instagram.com/ananditaa._2" target="_blank" rel="noopener noreferrer" className="p-2 bg-cafe-wood border border-cafe-border hover:border-cafe-amber/55 rounded-lg text-zinc-400 hover:text-cafe-amber transition-all" title="Instagram">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/anandita02/" target="_blank" rel="noopener noreferrer" className="p-2 bg-cafe-wood border border-cafe-border hover:border-cafe-amber/55 rounded-lg text-zinc-400 hover:text-cafe-amber transition-all" title="LinkedIn">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-sm font-semibold text-cafe-cream tracking-wider uppercase mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-cafe-amber transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-cafe-amber transition-colors">Our Menu</Link>
              </li>
              <li>
                <Link to="/bookings" className="hover:text-cafe-amber transition-colors">Book a Table</Link>
              </li>
              <li>
                <Link to="/coupons" className="hover:text-cafe-amber transition-colors">Discount Coupons</Link>
              </li>
            </ul>
          </div>

          {/* Opening Hours Column */}
          <div>
            <h3 className="text-sm font-semibold text-cafe-cream tracking-wider uppercase mb-4">
              <span className="flex items-center space-x-1">
                <Clock className="w-4 h-4 text-cafe-amber" />
                <span>Hours</span>
              </span>
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex justify-between">
                <span>Monday - Friday</span>
                <span className="text-cafe-cream">07:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday - Sunday</span>
                <span className="text-cafe-cream">08:00 AM - 11:00 PM</span>
              </li>
              <li className="text-xs text-cafe-amber/80 italic pt-1">
                *Kitchen closes 30 mins prior to closing.
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div>
            <h3 className="text-sm font-semibold text-cafe-cream tracking-wider uppercase mb-4">Contact Us</h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-cafe-amber shrink-0 mt-0.5" />
                <span>Gourmet Boulevard, VIP Road, Raipur, Chhattisgarh 492001</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-cafe-amber shrink-0" />
                <a href="mailto:ananditaindurkhya02@gmail.com" className="hover:text-cafe-amber transition-colors">
                  ananditaindurkhya02@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cafe-border/50 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} AromaHour Café Ltd. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
