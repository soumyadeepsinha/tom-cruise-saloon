
import React from 'react';
import { Scissors, Zap, Sparkles, Smile, Droplets, User, Waves, Ruler } from 'lucide-react';
import { Service } from './types';

export const SERVICES: Service[] = [
  { id: '1', name: 'Premium Haircut', description: 'Expert styling and precision cuts tailored to your face shape.', icon: 'Scissors', category: 'Hair' },
  { id: '2', name: 'Beard Styling', description: 'Classic trims and modern shaping for the perfect beard look.', icon: 'Ruler', category: 'Grooming' },
  { id: '3', name: 'Hair Coloring', description: 'High-end ammonia-free colors to redefine your look.', icon: 'Sparkles', category: 'Hair' },
  { id: '4', name: 'Relaxing Spa', description: 'Rejuvenating head and body spa for ultimate relaxation.', icon: 'Waves', category: 'Body' },
  { id: '5', name: 'Face Massage', description: 'Stress-relieving massage techniques to brighten your skin.', icon: 'Smile', category: 'Skin' },
  { id: '6', name: 'Tan Removal', description: 'Deep cleansing and detanning treatments for a fresh glow.', icon: 'Zap', category: 'Skin' },
  { id: '7', name: 'Shampoo & Wash', description: 'Professional hair wash with premium nourishing products.', icon: 'Droplets', category: 'Hair' },
  { id: '8', name: 'Body Massage', description: 'Full body therapeutic sessions by expert therapists.', icon: 'User', category: 'Body' },
];

export const SALOON_INFO = {
  name: 'Tom Cruise saloon',
  phone: '+91-9191919191',
  email: 'enquiry@tomcruisesaloon.com',
  rating: '4.8',
  totalReviews: '600+',
  locations: [
    {
      id: 'main',
      name: 'Tom Cruise saloon (Park Street)',
      address: '45A, Park Street, Near Flurys, Kolkata, West Bengal 700016',
      mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.584102283944!2d88.3510!3d22.5492!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02770588647575%3A0x6b772023d4204128!2sPark%20St%2C%20Kolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin'
    },
    {
      id: 'south',
      name: 'Tom Cruise saloon (Southern Avenue)',
      address: '88, Southern Avenue, Opp. Lake Stadium, Kolkata, West Bengal 700029',
      mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3686.0!2d88.35!3d22.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02770000000000%3A0x0!2sSouthern%20Ave%2C%20Kolkata!5e0!3m2!1sen!2sin!4v1700000000001!5m2!1sen!2sin'
    }
  ]
};
