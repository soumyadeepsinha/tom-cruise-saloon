
export interface Service {
  id: string;
  name: string;
  description: string;
  price?: string;
  icon: string;
  category: 'Hair' | 'Skin' | 'Body' | 'Grooming';
}

export interface Enquiry {
  email: string;
  message: string;
  timestamp: number;
}
