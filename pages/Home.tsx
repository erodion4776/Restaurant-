import React from 'react';
import { Link } from 'react-router-dom';
import { RESTAURANT_TAGLINE, CHEF_BIO, REVIEWS, MENU_ITEMS } from '../constants';
import { Star, ArrowRight, ChefHat } from 'lucide-react';

const Home: React.FC = () => {
  const featuredItems = MENU_ITEMS.filter(item => item.popular).slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16549766b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" 
            alt="Restaurant Ambience" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-8 animate-fade-in-up">
          <span className="text-gold-500 uppercase tracking-[0.2em] font-bold text-sm md:text-base">
            Welcome to Lumière
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-tight">
            {RESTAURANT_TAGLINE}
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto font-light">
            An unforgettable culinary journey where tradition meets innovation in the heart of the city.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Link 
              to="/reservations" 
              className="px-8 py-4 bg-gold-500 text-white font-bold uppercase tracking-widest hover:bg-gold-600 transition-colors"
            >
              Book a Table
            </Link>
            <Link 
              to="/menu" 
              className="px-8 py-4 border border-white text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors"
            >
              View Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-20 bg-neutral-950">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-gold-500 uppercase tracking-widest font-bold text-sm">Our Specialties</h2>
            <h3 className="text-4xl font-serif text-white">Featured Delicacies</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredItems.map((item) => (
              <div key={item.id} className="group relative overflow-hidden bg-neutral-900 rounded-sm">
                <div className="aspect-w-4 aspect-h-3 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-8 space-y-4">
                  <h4 className="text-2xl font-serif text-white">{item.name}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                  <div className="flex justify-between items-center pt-4 border-t border-neutral-800">
                    <span className="text-gold-500 font-bold text-xl">{item.price}</span>
                    <Link to="/menu" className="text-sm uppercase tracking-widest text-white hover:text-gold-500 flex items-center gap-2">
                      Order Now <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chef Spotlight */}
      <section className="py-20 bg-neutral-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-gold-500"></div>
              <img 
                src="https://picsum.photos/600/800?random=20" 
                alt="Head Chef" 
                className="w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-gold-500"></div>
            </div>
            <div className="w-full lg:w-1/2 space-y-8">
              <div className="flex items-center gap-3 text-gold-500">
                <ChefHat size={32} />
                <span className="uppercase tracking-widest font-bold">Meet the Master</span>
              </div>
              <h3 className="text-5xl font-serif text-white leading-tight">
                Chef Alexander Sterling
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                {CHEF_BIO}
              </p>
              <img src="https://picsum.photos/200/80?random=99" alt="Chef Signature" className="h-16 opacity-80 invert" />
              <Link 
                to="/about" 
                className="inline-block px-8 py-3 border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-white transition-all uppercase tracking-widest text-sm font-bold mt-4"
              >
                Read Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-neutral-950 relative overflow-hidden">
         {/* Decorative quotes */}
         <div className="absolute top-10 right-10 text-neutral-800 font-serif text-[200px] leading-none opacity-20 select-none">”</div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-gold-500 uppercase tracking-widest font-bold text-sm">Testimonials</h2>
            <h3 className="text-4xl font-serif text-white mt-4">What Our Guests Say</h3>
          </div>

          <div className="flex overflow-x-auto gap-8 pb-8 snap-x">
            {REVIEWS.map((review) => (
              <div key={review.id} className="min-w-[300px] md:min-w-[400px] bg-neutral-900 p-8 rounded-sm snap-center border border-neutral-800">
                <div className="flex gap-1 text-gold-500 mb-6">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-300 italic mb-6 text-lg">"{review.comment}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-neutral-800 overflow-hidden">
                    <img src={`https://picsum.photos/100/100?random=${review.id + 50}`} alt={review.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h5 className="text-white font-bold font-serif">{review.name}</h5>
                    <span className="text-xs text-gold-500 uppercase tracking-wide">{review.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;