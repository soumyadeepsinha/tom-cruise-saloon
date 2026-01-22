
import React from 'react';
import { Maximize2, Sparkles } from 'lucide-react';

const Interior: React.FC = () => {
  // 3 Rock-solid, high-availability professional images
  const images = [
    { 
      url: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=800&auto=format&fit=crop', 
      title: 'Styling Arena' 
    },
    { 
      url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800&auto=format&fit=crop', 
      title: 'Master Station' 
    },
    { 
      url: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=800&auto=format&fit=crop', 
      title: 'Premium Tools' 
    }
  ];

  return (
    <section id="gallery" className="py-24 dark:bg-[#0a0a0a] bg-gray-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="text-[#DAA520] w-5 h-5" />
              <span className="text-[#DAA520] font-bold tracking-[0.3em] uppercase text-sm">Gallery</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight dark:text-white text-gray-900">Elite Environment</h2>
            <p className="dark:text-gray-400 text-gray-600 mt-6 leading-relaxed text-lg">
              Explore the modern interior of Tom Cruise saloon. We've created a sanctuary where luxury meets precision.
            </p>
          </div>
        </div>

        {/* Simplified 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {images.map((img, idx) => (
            <div key={idx} className="relative group overflow-hidden rounded-[32px] border dark:border-white/10 border-black/5 aspect-[4/5] dark:bg-[#111] bg-gray-200">
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                style={{ display: 'block' }} // Force display
              />
              
              {/* Simple Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-[#DAA520] text-xs font-bold uppercase tracking-widest mb-1">Tom Cruise saloon</p>
                    <h3 className="text-white font-bold text-xl">{img.title}</h3>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                    <Maximize2 size={18} className="text-white" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Interior;
