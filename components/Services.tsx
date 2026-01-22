
import React from 'react';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 dark:bg-[#0a0a0a] bg-gray-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-[#DAA520] font-bold tracking-[0.3em] uppercase text-sm">Our Expertise</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 dark:text-white text-gray-900">Luxury Grooming Services</h2>
          <div className="w-24 h-1 bg-[#DAA520] mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => {
            const IconComponent = (Icons as any)[service.icon];
            return (
              <div 
                key={service.id} 
                className="group p-8 glass rounded-3xl dark:hover:bg-white/10 hover:bg-black/5 transition-all duration-500 relative overflow-hidden cursor-default shadow-sm border dark:border-white/10 border-black/5"
              >
                <div className="absolute top-0 right-0 p-2 dark:text-white text-black opacity-10 animate-soft-pulse pointer-events-none">
                  <IconComponent size={100} strokeWidth={1} />
                </div>
                
                <div className="w-14 h-14 rounded-xl bg-[#DAA520]/20 flex items-center justify-center mb-6 text-[#DAA520] transition-all duration-500 group-hover:bg-[#DAA520] group-hover:text-black group-hover:scale-110 group-hover:rotate-6 shadow-lg shadow-black/10">
                  <IconComponent size={28} className="transition-transform duration-500 group-hover:scale-110" />
                </div>
                
                <h3 className="text-xl font-bold mb-3 dark:text-white text-gray-900 group-hover:text-[#DAA520] transition-colors">{service.name}</h3>
                <p className="dark:text-gray-400 text-gray-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                
                <span className="text-xs font-bold text-[#DAA520] tracking-widest uppercase flex items-center gap-2 group/link">
                  View Details 
                  <Icons.ArrowRight size={14} className="group-hover/link:translate-x-2 transition-transform duration-300" />
                </span>

                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#DAA520] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            );
          })}
        </div>

        <div className="mt-20 p-12 rounded-[40px] dark:bg-gradient-to-r dark:from-[#111] dark:to-[#0a0a0a] bg-white border dark:border-white/5 border-black/5 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group">
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-[#DAA520]/10 blur-[80px] group-hover:bg-[#DAA520]/20 transition-all duration-700 rounded-full animate-float"></div>
          
          <div className="max-w-xl text-center md:text-left relative z-10">
            <h3 className="text-2xl font-bold mb-2 dark:text-white text-gray-900">Looking for a complete makeover?</h3>
            <p className="dark:text-gray-400 text-gray-600">Our signature combo packages offer the best value for hair, beard, and facial treatments.</p>
          </div>
          
          <div className="flex flex-col gap-4 w-full md:w-auto relative z-10">
            <button className="px-10 py-4 dark:bg-white bg-black dark:text-black text-white font-bold rounded-full hover:bg-[#DAA520] dark:hover:bg-[#DAA520] transition-all hover:scale-105 active:scale-95 shadow-2xl">
              GET A CUSTOM QUOTE
            </button>
            <a 
              href="#contact" 
              className="px-10 py-4 border-2 border-[#DAA520] text-[#DAA520] font-bold rounded-full hover:bg-[#DAA520] hover:text-black transition-all hover:scale-105 active:scale-95 text-center"
            >
              BOOK AN APPOINTMENT
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
