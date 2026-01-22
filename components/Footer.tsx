
import React from 'react';
import { Scissors, Instagram, Facebook, Twitter, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { SALOON_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="dark:bg-[#050505] bg-gray-50 pt-24 pb-12 border-t dark:border-white/5 border-black/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-16 mb-16">
          {/* Brand Identity */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-[#DAA520] rounded-lg">
                <Scissors className="text-black w-6 h-6" />
              </div>
              <span className="text-2xl font-serif font-bold tracking-tight dark:text-white text-gray-900 uppercase">TOM CRUISE SALOON</span>
            </div>
            <p className="dark:text-gray-500 text-gray-600 max-w-sm mb-8 leading-relaxed">
              Kolkata's premier destination for modern grooming. A luxury experience across multiple branches where precision meets style.
            </p>
            <div className="flex gap-4 mt-auto">
              {[Instagram, Facebook, Twitter].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full dark:bg-white/5 bg-black/5 flex items-center justify-center hover:bg-[#DAA520] hover:text-black transition-all dark:text-gray-400 text-gray-600">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-bold mb-8 text-sm uppercase tracking-[0.2em] text-[#DAA520]">Our Locations</h4>
            <ul className="space-y-8 text-sm dark:text-gray-400 text-gray-600">
              {SALOON_INFO.locations.map(loc => (
                <li key={loc.id} className="group">
                  <p className="dark:text-white text-gray-900 font-bold text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
                    <MapPin size={12} className="text-[#DAA520]" />
                    {loc.name.split('(')[0]}
                  </p>
                  <p className="leading-relaxed group-hover:text-[#DAA520] transition-colors">
                    {loc.address}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Combined Hours and Contact */}
          <div className="flex flex-col space-y-12">
            {/* Opening Hours Section */}
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-[0.2em] text-[#DAA520]">Opening Hours</h4>
              <ul className="space-y-4 text-sm dark:text-gray-400 text-gray-600">
                <li className="flex items-center gap-3">
                  <Clock size={16} className="text-[#DAA520]" />
                  <div className="flex justify-between w-full">
                    <span>Mon - Sat</span> 
                    <span className="font-medium dark:text-white text-gray-900">10:00 AM - 09:00 PM</span>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Clock size={16} className="text-[#DAA520]" />
                  <div className="flex justify-between w-full">
                    <span>Sunday</span> 
                    <span className="font-medium dark:text-white text-gray-900">11:00 AM - 08:00 PM</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Contact Details Section - Horizontal Layout for items */}
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-[0.2em] text-[#DAA520]">Contact Details</h4>
              <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm dark:text-gray-400 text-gray-600">
                <div className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-[#DAA520]/10 flex items-center justify-center text-[#DAA520] group-hover:bg-[#DAA520] group-hover:text-black transition-colors">
                    <Phone size={14} />
                  </div>
                  <span className="font-bold dark:text-white text-gray-900">{SALOON_INFO.phone}</span>
                </div>
                <div className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-[#DAA520]/10 flex items-center justify-center text-[#DAA520] group-hover:bg-[#DAA520] group-hover:text-black transition-colors">
                    <Mail size={14} />
                  </div>
                  <span className="dark:text-gray-400 text-gray-600">{SALOON_INFO.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t dark:border-white/5 border-black/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs dark:text-gray-600 text-gray-500 font-medium">
          <p>© {new Date().getFullYear()} TOM CRUISE SALOON. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-[#DAA520]">Privacy Policy</a>
            <a href="#" className="hover:text-[#DAA520]">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
