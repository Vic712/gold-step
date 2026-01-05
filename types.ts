
export interface Room {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  amenities: string[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export type SectionId = 'home' | 'rooms' | 'reviews' | 'about' | 'contact';
