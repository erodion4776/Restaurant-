import React from 'react';

const Gallery: React.FC = () => {
  const images = Array.from({ length: 9 }).map((_, i) => ({
    src: `https://picsum.photos/800/800?random=${i + 30}`,
    alt: `Gallery Image ${i + 1}`
  }));

  return (
    <div className="pt-24 pb-20 bg-neutral-950 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-5xl font-serif text-white">Gallery</h1>
          <p className="text-gray-400 max-w-lg mx-auto">
            A visual journey through our atmosphere, our food, and our moments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, idx) => (
            <div key={idx} className="group relative overflow-hidden aspect-square cursor-pointer">
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100" 
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-serif italic text-xl border-b border-gold-500 pb-1">View</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
