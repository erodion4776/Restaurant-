import React from 'react';
import { CHEF_BIO } from '../constants';

const About: React.FC = () => {
  return (
    <div className="pt-24 bg-neutral-950 min-h-screen">
      
      {/* Hero Section */}
      <div className="relative h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0">
          <img src="https://picsum.photos/1920/1080?random=11" alt="Restaurant Interior" className="w-full h-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 text-center space-y-4 px-6">
          <h1 className="text-5xl md:text-7xl font-serif text-white">Our Story</h1>
          <p className="text-gold-500 uppercase tracking-widest font-bold">Est. 2015</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20 space-y-24">
        
        {/* The Beginning */}
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 space-y-6">
            <h2 className="text-gold-500 uppercase tracking-widest font-bold text-sm">The Beginning</h2>
            <h3 className="text-4xl font-serif text-white">A Vision of Elegance</h3>
            <p className="text-gray-400 leading-relaxed text-lg">
              Lumière began with a simple yet ambitious dream: to create a dining sanctuary where food is not just eaten, but experienced. Founded by a team of passionate gourmands, our restaurant has grown from a humble bistro into one of the city's most awarded fine dining destinations.
            </p>
            <p className="text-gray-400 leading-relaxed text-lg">
              We believe in the power of ingredients. Every vegetable is sourced from local organic farms, every cut of meat is ethically raised, and every seafood dish tells the story of the ocean.
            </p>
          </div>
          <div className="md:w-1/2">
            <img src="https://picsum.photos/800/600?random=12" alt="Kitchen Action" className="w-full h-auto rounded-sm shadow-xl" />
          </div>
        </div>

        {/* Philosophy */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-12">
           <div className="md:w-1/2 space-y-6">
            <h2 className="text-gold-500 uppercase tracking-widest font-bold text-sm">Our Philosophy</h2>
            <h3 className="text-4xl font-serif text-white">Art on a Plate</h3>
            <p className="text-gray-400 leading-relaxed text-lg">
              {CHEF_BIO}
            </p>
            <p className="text-gray-400 leading-relaxed text-lg">
              Our kitchen is a laboratory of flavors, where traditional techniques meet modern innovation. We strive for perfection in every detail, from the temperature of the wine to the placement of the garnish.
            </p>
          </div>
          <div className="md:w-1/2 grid grid-cols-2 gap-4">
            <img src="https://picsum.photos/400/500?random=13" alt="Detail 1" className="w-full h-full object-cover rounded-sm mt-8" />
            <img src="https://picsum.photos/400/500?random=14" alt="Detail 2" className="w-full h-full object-cover rounded-sm mb-8" />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-neutral-800 text-center">
          <div>
            <span className="block text-4xl font-serif text-gold-500 mb-2">15+</span>
            <span className="text-gray-400 uppercase tracking-widest text-xs">Years Experience</span>
          </div>
          <div>
            <span className="block text-4xl font-serif text-gold-500 mb-2">50+</span>
            <span className="text-gray-400 uppercase tracking-widest text-xs">Team Members</span>
          </div>
          <div>
            <span className="block text-4xl font-serif text-gold-500 mb-2">3</span>
            <span className="text-gray-400 uppercase tracking-widest text-xs">Michelin Stars</span>
          </div>
          <div>
            <span className="block text-4xl font-serif text-gold-500 mb-2">12k</span>
            <span className="text-gray-400 uppercase tracking-widest text-xs">Happy Guests</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
