import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Interior from './components/Interior';
import StyleAssistant from './components/StyleAssistant';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { ChevronUp } from 'lucide-react';

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    // Set Light mode to default (false) if no preference is saved
    return saved ? saved === 'dark' : false;
  });

  useEffect(() => {
    // Update body classes for theme
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.body.classList.remove('bg-white', 'text-gray-900');
      document.body.classList.add('bg-[#0a0a0a]', 'text-gray-100');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('bg-[#0a0a0a]', 'text-gray-100');
      document.body.classList.add('bg-white', 'text-gray-900');
    }
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a[href^="#"]');
      if (anchor) {
        e.preventDefault();
        const targetId = anchor.getAttribute('href')?.substring(1);
        const element = document.getElementById(targetId || '');
        if (element) {
          window.scrollTo({
            top: element.offsetTop - 80,
            behavior: 'smooth'
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark bg-[#0a0a0a] text-gray-100' : 'bg-white text-gray-900 light-theme'} selection:bg-[#DAA520] selection:text-black`}>
      <Navbar toggleTheme={toggleTheme} isDarkMode={isDarkMode} />
      <main>
        <Hero />
        <Services />
        <StyleAssistant />
        <Testimonials />
        <Interior />
        
        <div className="bg-[#DAA520] py-6 overflow-hidden flex whitespace-nowrap">
           <div className="flex animate-marquee gap-12 items-center">
             {[1,2,3,4,5].map(i => (
               <div key={i} className="flex items-center gap-4 text-black font-black uppercase text-2xl md:text-4xl tracking-tighter">
                 <span>4.3 GOOGLE RATING</span>
                 <div className="w-3 h-3 bg-black rounded-full"></div>
                 <span>MODERN MAKEOVERS</span>
                 <div className="w-3 h-3 bg-black rounded-full"></div>
                 <span>PREMIUM GROOMING</span>
                 <div className="w-3 h-3 bg-black rounded-full"></div>
               </div>
             ))}
           </div>
        </div>

        <ContactForm />
      </main>
      <Footer />

      <button 
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-[60] w-12 h-12 bg-[#DAA520] text-black rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 transform ${showScrollTop ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-10 opacity-0 scale-50 pointer-events-none'} hover:scale-110 active:scale-95`}
        aria-label="Scroll to top"
      >
        <ChevronUp size={24} />
      </button>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-15px) rotate(2deg); }
        }
        @keyframes soft-pulse {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.2; transform: scale(1.05); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-soft-pulse {
          animation: soft-pulse 4s ease-in-out infinite;
        }
        ::-webkit-scrollbar {
          width: 10px;
        }
        ::-webkit-scrollbar-track {
          background: ${isDarkMode ? '#0a0a0a' : '#f0f0f0'};
        }
        ::-webkit-scrollbar-thumb {
          background: ${isDarkMode ? '#222' : '#ccc'};
          border-radius: 5px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #DAA520;
        }
      `}</style>
    </div>
  );
}

export default App;