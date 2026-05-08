// src/types/index.ts

export type BusinessStatus = 'Open Now' | 'Closed' | 'Closing Soon';

export interface Business {
  id: string;
  business_name: string;
  category_id: string;
  category_name: string; // e.g., 'Restaurant', 'Cafe'
  region_id: string;
  neighbourhood: string; // e.g., 'Osu', 'East Legon'
  address: string;
  gps_coordinates: { lat: number; lng: number };
  
  // Contact & Operations
  phone_number: string;
  whatsapp_number: string;
  opening_hours: Record<string, string>; // e.g., { monday: '08:00-20:00' }
  
  // Trust Signals
  is_verified: boolean;
  last_verified_at: string; // ISO Date string
  
  // Amenities & Attributes
  price_range: '$' | '$$' | '$$$' | '$$$$';
  parking: boolean;
  wifi: boolean;
  delivery: boolean;
  payment_methods: string[];
  
  // Media
  cover_image: string;
  gallery_images: string[];
}

export interface Category {
  id: string;
  category_name: string;
  display_order: number;
}