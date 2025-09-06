export interface Review {
  author: string;
  rating: number;
  comment: string;
  text: string;
}

export interface Pet {
  id: number;
  name: string;
  description: string;
  type: string;
  age: number;
  size: string;
  origin: string;
  price: number;
  reviews: Review[];
  status?: 'u toku' | 'preuzeto' | 'otkazano';
}
