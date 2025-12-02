import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Mail, Phone } from 'lucide-react';
import { RESTAURANT_NAME, CONTACT_EMAIL, CONTACT_PHONE } from '../constants';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-900 border-t border-neutral-800 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-white mb-4">
              {RESTAURANT_NAME}
            </h3>
            <p className="text-sm leading-relaxed text-gray-400">
              Experience the art of fine dining. Where flavor meets elegance, and every meal is a celebration.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-gold-500 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-gold-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-gold-500 transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6 text-sm">Explore</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-gold-500 transition-colors">Home</Link></li>
              <li><Link to="/menu" className="hover:text-gold-500 transition-colors">Our Menu</Link></li>
              <li><Link to="/about" className="hover:text-gold-500 transition-colors">Our Story</Link></li>
              <li><Link to="/gallery" className="hover:text-gold-500 transition-colors">Gallery</Link></li>
              <li><Link to="/reservations" className="hover:text-gold-500 transition-colors">Reservations</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6 text-sm">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="text-gold-500 mt-1 shrink-0" size={16} />
                <span>123 Culinary Avenue,<br />Metropolis, NY 10012</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-gold-500 shrink-0" size={16} />
                <span>{CONTACT_PHONE}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-gold-500 shrink-0" size={16} />
                <span>{CONTACT_EMAIL}</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6 text-sm">Opening Hours</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex justify-between">
                <span>Mon - Thu</span>
                <span className="text-white">5:00 PM - 10:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Fri - Sat</span>
                <span className="text-white">5:00 PM - 11:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="text-white">11:00 AM - 9:30 PM</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} {RESTAURANT_NAME}. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
