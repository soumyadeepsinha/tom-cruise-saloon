
import React, { useState, useEffect } from 'react';
import { Menu, X, Scissors, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  toggleTheme: () => void;
  isDarkMode: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ toggleTheme, isDarkMode }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  const bgColor = isScrolled 
    ? (isDarkMode ? 'bg-[#0a0a0a]/90 border-white/5' : 'bg-white/90 border-black/5 shadow-sm')
    : 'bg-transparent border-transparent';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 backdrop-blur-md border-b ${bgColor} ${isScrolled ? 'py-4' : 'py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2 group">
          <div className="p-2 bg-gradient-to-br from-[#B8860B] to-[#FFD700] rounded-lg">
            <Scissors className="text-black w-6 h-6" />
          </div>
          <span className={`text-2xl font-serif font-bold tracking-tighter ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            TOM CRUISE <span className="text-[#DAA520]">SALOON</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium transition-colors tracking-wide uppercase ${isDarkMode ? 'text-white hover:text-[#DAA520]' : 'text-gray-700 hover:text-[#DAA520]'}`}
            >
              {link.name}
            </a>
          ))}
          
          <button 
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-all duration-300 ${isDarkMode ? 'bg-white/5 text-[#DAA520] hover:bg-white/10' : 'bg-black/5 text-gray-700 hover:bg-black/10'}`}
            aria-label="Toggle Theme"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        <div className="hidden md:block">
          <a 
            href="#contact" 
            className={`px-6 py-2.5 text-sm font-bold rounded-full transition-all hover:scale-105 ${isDarkMode ? 'bg-white text-black hover:bg-[#DAA520]' : 'bg-black text-white hover:bg-[#DAA520] hover:text-black'}`}
          >
            BOOK NOW
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className={`p-2 rounded-full ${isDarkMode ? 'text-[#DAA520]' : 'text-gray-700'}`}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button 
            className={isDarkMode ? 'text-white' : 'text-gray-900'} 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 transition-transform duration-500 md:hidden ${isDarkMode ? 'bg-[#0a0a0a]' : 'bg-white'} ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-2xl font-serif font-bold hover:text-[#DAA520] ${isDarkMode ? 'text-white' : 'text-gray-900'}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className={`mt-4 px-10 py-4 text-lg font-bold rounded-full ${isDarkMode ? 'bg-white text-black' : 'bg-black text-white'}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            BOOK NOW
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
