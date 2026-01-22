
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, ArrowRight } from 'lucide-react';
import { SALOON_INFO } from '../constants';
import { simulateAdminResponse } from '../services/geminiService';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({ email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [adminResponse, setAdminResponse] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState(SALOON_INFO.locations[0]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Get simulated admin response from Gemini
    const resp = await simulateAdminResponse(formData.email, formData.message);
    setAdminResponse(resp);
    
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <section id="contact" className="py-24 relative dark:bg-[#0a0a0a] bg-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
        <div>
          <span className="text-[#DAA520] font-bold tracking-[0.3em] uppercase text-sm">Reach Out</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-10 dark:text-white text-gray-900">Visit Our <br /><span className="text-[#DAA520]">Modern Branches</span></h2>
          
          <div className="space-y-6 mb-12">
            {SALOON_INFO.locations.map((loc) => (
              <div 
                key={loc.id}
                onClick={() => setSelectedLocation(loc)}
                className={`p-6 rounded-3xl border transition-all cursor-pointer group ${selectedLocation.id === loc.id ? 'dark:bg-white/10 bg-black/5 border-[#DAA520]' : 'dark:bg-white/5 bg-gray-50 dark:border-white/10 border-gray-200 hover:border-[#DAA520]/50'}`}
              >
                <div className="flex gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${selectedLocation.id === loc.id ? 'bg-[#DAA520] text-black' : 'dark:bg-white/5 bg-white text-[#DAA520] shadow-sm'}`}>
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-1">{loc.name}</p>
                    <p className={`text-base leading-snug ${selectedLocation.id === loc.id ? 'dark:text-white text-gray-900' : 'dark:text-gray-400 text-gray-600'}`}>{loc.address}</p>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex flex-wrap gap-8 mt-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl dark:bg-white/5 bg-gray-100 flex items-center justify-center text-[#DAA520] shadow-sm">
                  <Phone size={20} />
                </div>
                <p className="text-lg font-bold dark:text-white text-gray-900">{SALOON_INFO.phone}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl dark:bg-white/5 bg-gray-100 flex items-center justify-center text-[#DAA520] shadow-sm">
                  <Mail size={20} />
                </div>
                <p className="dark:text-gray-300 text-gray-600 font-medium">{SALOON_INFO.email}</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden border dark:border-white/10 border-gray-200 h-80 relative group shadow-lg">
             <iframe 
                src={selectedLocation.mapEmbed} 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="dark:grayscale dark:opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
             ></iframe>
             <div className="absolute top-4 left-4 glass px-4 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase pointer-events-none text-[#DAA520] dark:text-white">
               Viewing: {selectedLocation.id === 'main' ? 'Main Branch' : 'Paikpara Branch'}
             </div>
          </div>
        </div>

        <div className="relative">
          <div className="glass p-8 md:p-12 rounded-[40px] sticky top-32 shadow-2xl dark:border-white/10 border-gray-100">
            {!isSuccess ? (
              <>
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 dark:text-white text-gray-900">
                  Quick Enquiry
                  <div className="w-2 h-2 rounded-full bg-[#DAA520] animate-pulse"></div>
                </h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Your Email Address</label>
                    <input 
                      type="email" 
                      required
                      placeholder="alex@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full dark:bg-white/5 bg-gray-50 border dark:border-white/10 border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#DAA520] transition-colors dark:text-white text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">What's on your mind?</label>
                    <textarea 
                      required
                      placeholder="I'd like to book an appointment for a haircut and spa..."
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full dark:bg-white/5 bg-gray-50 border dark:border-white/10 border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#DAA520] transition-colors resize-none dark:text-white text-gray-900"
                    />
                  </div>
                  <button 
                    disabled={isSubmitting}
                    className="w-full py-5 bg-[#DAA520] text-black font-bold rounded-2xl hover:bg-[#B8860B] transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-xl"
                  >
                    {isSubmitting ? 'SENDING ENQUIRY...' : (
                      <>
                        SEND MESSAGE <Send size={20} />
                      </>
                    )}
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-12 animate-in zoom-in duration-500">
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
                  <CheckCircle size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-4 dark:text-white text-gray-900">Message Sent!</h3>
                <p className="dark:text-gray-400 text-gray-600 mb-8">Thank you for contacting Ayat Saloon. Our admin has received your email and will get back to you soon.</p>
                
                {adminResponse && (
                  <div className="mt-8 text-left dark:bg-white/5 bg-gray-50 border dark:border-white/10 border-gray-200 rounded-3xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-2 bg-[#DAA520]/20 text-[10px] font-bold text-[#DAA520] rounded-bl-xl uppercase tracking-tighter">
                      Automatic Admin Preview
                    </div>
                    <p className="text-xs font-bold text-[#DAA520] mb-3 uppercase tracking-widest">Admin Reply Draft:</p>
                    <div className="text-sm dark:text-gray-300 text-gray-700 italic whitespace-pre-line leading-relaxed">
                      {adminResponse}
                    </div>
                  </div>
                )}

                <button 
                  onClick={() => { setIsSuccess(false); setFormData({ email: '', message: '' }); }}
                  className="mt-8 text-sm font-bold flex items-center gap-2 mx-auto hover:text-[#DAA520] transition-colors dark:text-white text-gray-900"
                >
                  Send another enquiry <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
