export interface Property {
  id: string;
  title: string;
  areaName: string;
  radiusKm: number;
  landSize: number;
  landUnit: 'sq yards' | 'sq feet' | 'acres' | 'cents';
  priceMin: number;
  priceMax: number;
  landType: 'Agricultural' | 'Residential' | 'Commercial' | 'Industrial' | 'Mixed';
  description: string;
  features: string[];
  imageUrl: string;
  isPremium: boolean;
  createdAt: Date;
  status: 'active' | 'sold' | 'pending';
}

export interface Lead {
  id: string;
  propertyId: string;
  propertyTitle: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  budget: string;
  message: string;
  status: 'new' | 'contacted' | 'verified' | 'site-visit' | 'negotiation' | 'closed' | 'rejected';
  createdAt: Date;
  notes: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'support' | 'user';
}
