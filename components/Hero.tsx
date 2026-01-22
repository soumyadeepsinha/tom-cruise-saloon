
import React from 'react';
import { Star, ChevronRight } from 'lucide-react';
import { SALOON_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden dark:bg-[#0a0a0a] bg-white transition-colors duration-300">
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#DAA520]/10 blur-[150px] rounded-full animate-float"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-[#B8860B]/5 blur-[100px] rounded-full animate-float" style={{ animationDelay: '-2s' }}></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full dark:bg-white/5 bg-black/5 border dark:border-white/10 border-black/10 mb-6">
            <Star className="w-4 h-4 text-[#DAA520] fill-[#DAA520]" />
            <span className="text-xs font-semibold tracking-wider uppercase dark:text-gray-100 text-gray-900">{SALOON_INFO.rating} Rating on Google Maps</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold leading-tight mb-6 dark:text-white text-gray-900">
            Elegance <br />
            <span className="gold-gradient italic">Redefined.</span>
          </h1>
          
          <p className="text-lg dark:text-gray-400 text-gray-600 mb-8 max-w-lg leading-relaxed">
            Experience premium grooming at Kolkata's finest modern saloon. Our expert stylists blend classic artistry with contemporary trends for a look that's uniquely yours.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#services" 
              className="px-8 py-4 bg-[#DAA520] text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-[#B8860B] transition-all group shadow-xl"
            >
              EXPLORE SERVICES
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 dark:bg-white/5 bg-black/5 border dark:border-white/10 border-black/10 font-bold rounded-xl flex items-center justify-center hover:bg-[#DAA520]/10 transition-all dark:text-white text-gray-900"
            >
              CONTACT US
            </a>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map(i => (
                <img 
                  key={i} 
                  src={`https://picsum.photos/seed/${i + 20}/100/100`} 
                  className="w-12 h-12 rounded-full border-2 dark:border-[#0a0a0a] border-white object-cover" 
                  alt="Customer" 
                />
              ))}
            </div>
            <div className="text-sm">
              <p className="font-bold dark:text-white text-gray-900">450+ Happy Clients</p>
              <p className="dark:text-gray-500 text-gray-600">Kolkata's preferred choice</p>
            </div>
          </div>
        </div>

        <div className="relative hidden md:block">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] border dark:border-white/10 border-black/10 shadow-2xl dark:bg-[#111] bg-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=1000" 
              alt="Premium Saloon Interior" 
              className="w-full h-full object-cover transition-all duration-700 scale-105 hover:scale-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          </div>
          <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl max-w-[240px] shadow-2xl dark:text-white text-gray-900">
            <p className="text-sm italic opacity-80">"The interior is modern, clean, and the staff are absolute perfectionists. Highly recommended!"</p>
            <p className="mt-2 font-bold text-[#DAA520] text-xs uppercase tracking-widest">— Sumit R.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
