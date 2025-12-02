import React, { useState } from 'react';
import { MenuCategory, MenuItem } from '../types';
import { MENU_ITEMS } from '../constants';
import { Sparkles, Loader2 } from 'lucide-react';
import { getPairingRecommendation } from '../services/geminiService';

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>(MenuCategory.STARTERS);
  
  // States for AI Pairing Modal
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [pairing, setPairing] = useState<string>('');
  const [loadingPairing, setLoadingPairing] = useState(false);

  const categories = Object.values(MenuCategory);
  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  const handleGetPairing = async (item: MenuItem) => {
    setSelectedDish(item);
    setLoadingPairing(true);
    setPairing('');
    
    // Simulate slight network delay for effect if API is instant
    const suggestion = await getPairingRecommendation(item.name);
    setPairing(suggestion);
    setLoadingPairing(false);
  };

  return (
    <div className="pt-24 pb-20 bg-neutral-950 min-h-screen">
      {/* Header */}
      <div className="text-center space-y-4 mb-16 px-6">
        <h1 className="text-5xl font-serif text-white">Our Menu</h1>
        <p className="text-gray-400 max-w-lg mx-auto">
          Culinary excellence crafted with passion. Explore our curated selection of fine dishes and beverages.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="container mx-auto px-6 mb-12">
        <div className="flex flex-wrap justify-center gap-4 border-b border-neutral-800 pb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 text-sm uppercase tracking-widest font-bold transition-all ${
                activeCategory === category
                  ? 'text-gold-500 border-b-2 border-gold-500'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-12 gap-y-16">
          {filteredItems.map((item) => (
            <div key={item.id} className="flex gap-6 group">
              <div className="w-24 h-24 sm:w-32 sm:h-32 shrink-0 rounded-full overflow-hidden border-2 border-neutral-800 group-hover:border-gold-500 transition-colors">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="flex-grow space-y-2">
                <div className="flex justify-between items-baseline border-b border-dashed border-neutral-800 pb-2">
                  <h3 className="text-xl font-serif text-white group-hover:text-gold-500 transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-gold-500 font-bold text-lg">{item.price}</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                
                {/* AI Feature Button */}
                {item.category !== MenuCategory.DRINKS && (
                  <button 
                    onClick={() => handleGetPairing(item)}
                    className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 mt-2 transition-colors"
                  >
                    <Sparkles size={12} />
                    <span>AI Pairing Suggestion</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Pairing Modal */}
      {selectedDish && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-neutral-900 border border-gold-500/30 p-8 rounded-lg max-w-md w-full relative shadow-2xl">
            <button 
              onClick={() => setSelectedDish(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              ✕
            </button>
            
            <div className="text-center space-y-6">
              <div className="inline-block p-3 rounded-full bg-indigo-900/30 text-indigo-400">
                <Sparkles size={24} />
              </div>
              
              <div>
                <h3 className="text-gold-500 text-sm uppercase tracking-widest mb-1">Sommelier AI</h3>
                <h2 className="text-2xl font-serif text-white">Pairing for {selectedDish.name}</h2>
              </div>

              <div className="min-h-[80px] flex items-center justify-center">
                {loadingPairing ? (
                  <div className="flex flex-col items-center gap-3 text-gray-400">
                    <Loader2 className="animate-spin" size={24} />
                    <span className="text-sm">Consulting the virtual cellar...</span>
                  </div>
                ) : (
                  <p className="text-lg text-gray-200 italic font-serif leading-relaxed">
                    "{pairing}"
                  </p>
                )}
              </div>

              <button 
                onClick={() => setSelectedDish(null)}
                className="w-full py-3 bg-gold-500 text-white font-bold uppercase tracking-widest hover:bg-gold-600 transition-colors rounded-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Menu;
