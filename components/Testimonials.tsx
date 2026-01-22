
import React from 'react';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  rating: number;
  text: string;
  image: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    rating: 5,
    text: "The best grooming experience I've had in Kolkata. The attention to detail during my hair styling was exceptional. Truly a modern saloon with a classic touch.",
    image: "https://picsum.photos/seed/rahul/100/100"
  },
  {
    id: 2,
    name: "Ananya Mukherjee",
    rating: 5,
    text: "I visited Ayat Saloon for a facial and spa session. The ambiance is so calming and the staff is extremely professional. My skin feels rejuvenated!",
    image: "https://picsum.photos/seed/ananya/100/100"
  },
  {
    id: 3,
    name: "Vikram Kothari",
    rating: 4,
    text: "Great vibe and modern interior. I got a complete makeover for a wedding and everyone loved it. Definitely worth the 4.3+ rating on Google.",
    image: "https://picsum.photos/seed/vikram/100/100"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-24 relative overflow-hidden dark:bg-[#0a0a0a] bg-white transition-colors duration-300">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#DAA520]/5 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#DAA520] font-bold tracking-[0.3em] uppercase text-sm">Social Proof</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 dark:text-white text-gray-900">Voices of Our Clients</h2>
          <div className="w-24 h-1 bg-[#DAA520] mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div 
              key={testimonial.id} 
              className="glass p-8 rounded-[40px] border dark:border-white/5 border-black/5 hover:border-[#DAA520]/30 transition-all duration-500 group relative shadow-sm"
            >
              <Quote className="absolute top-8 right-8 text-[#DAA520]/20 group-hover:text-[#DAA520]/40 transition-colors" size={40} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className={`${i < testimonial.rating ? 'text-[#DAA520] fill-[#DAA520]' : 'text-gray-300 dark:text-gray-600'}`} 
                  />
                ))}
              </div>

              <p className="dark:text-gray-300 text-gray-700 mb-8 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#DAA520]/30"
                />
                <div>
                  <h4 className="font-bold dark:text-white text-gray-900">{testimonial.name}</h4>
                  <p className="text-xs dark:text-gray-500 text-gray-500 uppercase tracking-widest">Verified Customer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
