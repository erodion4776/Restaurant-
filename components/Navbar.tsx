import React, { useState, useEffect } from 'react';
import { Menu, X, Utensils } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { RESTAURANT_NAME } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navClass = `fixed w-full z-50 transition-all duration-300 ${
    scrolled ? 'bg-neutral-900/95 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'
  }`;

  const linkClass = "text-gray-300 hover:text-gold-500 transition-colors uppercase tracking-widest text-sm font-semibold";

  return (
    <nav className={navClass}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2 group">
          <Utensils className="h-8 w-8 text-gold-500 group-hover:rotate-12 transition-transform" />
          <span className="text-2xl font-serif font-bold text-white tracking-wider">
            {RESTAURANT_NAME.split(' ')[0]}<span className="text-gold-500">{RESTAURANT_NAME.split(' ')[1]}</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          <Link to="/" className={linkClass}>Home</Link>
          <Link to="/about" className={linkClass}>About</Link>
          <Link to="/menu" className={linkClass}>Menu</Link>
          <Link to="/gallery" className={linkClass}>Gallery</Link>
          <Link to="/contact" className={linkClass}>Contact</Link>
          <Link 
            to="/reservations" 
            className="px-6 py-2 border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-white transition-all uppercase tracking-widest text-sm font-bold"
          >
            Book Table
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-neutral-900 border-t border-neutral-800 flex flex-col items-center py-8 space-y-6 animate-fade-in">
          <Link to="/" className={linkClass}>Home</Link>
          <Link to="/about" className={linkClass}>About</Link>
          <Link to="/menu" className={linkClass}>Menu</Link>
          <Link to="/gallery" className={linkClass}>Gallery</Link>
          <Link to="/contact" className={linkClass}>Contact</Link>
          <Link to="/reservations" className="px-8 py-3 bg-gold-500 text-white font-bold uppercase tracking-widest">
            Book Now
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
