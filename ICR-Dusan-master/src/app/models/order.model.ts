export interface Order {
  id: number;
  petId: number;
  userId: number;
  status: 'preuzeto' | 'u toku' | 'otkazano';
  rating?: number;
}
