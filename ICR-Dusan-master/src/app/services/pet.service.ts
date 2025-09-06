import { Injectable } from '@angular/core';
import { Pet } from '../models/pet.model';
import { Review } from '../models/pet.model';


@Injectable({
  providedIn: 'root'
})
export class PetService {
  private pets: Pet[] = [
    { id: 1, name: 'Bela', description: 'Mala bela mačka', type: 'Mačka', age: 2, size: 'Small', origin: 'Srbija', price: 50, reviews: [] },
    { id: 2, name: 'Rex', description: 'Veliki pas čuvar', type: 'Pas', age: 4, size: 'Large', origin: 'Nemačka', price: 150, reviews: [] },
    { id: 3, name: 'Kiki', description: 'Šarena ptica', type: 'Ptica', age: 1, size: 'Small', origin: 'Brazil', price: 30, reviews: [] },
    { id: 4, name: 'Luna', description: 'Zlatni retriver, veoma umiljat', type: 'Pas', age: 3, size: 'Medium', origin: 'Srbija', price: 200, reviews: [] },
    { id: 5, name: 'Milo', description: 'Mali hrt, vrlo brz', type: 'Pas', age: 5, size: 'Small', origin: 'Engleska', price: 180, reviews: [] },
    { id: 6, name: 'Maza', description: 'Siva persijska mačka', type: 'Mačka', age: 3, size: 'Medium', origin: 'Turska', price: 120, reviews: [] }
  ];

  getPets(): Pet[] {
    return this.pets;
  }

  getPetById(id: number): Pet | undefined {
    return this.pets.find(pet => pet.id === id);
  }
  addReview(petId: number, review: Review): void {
    const pet = this.pets.find(p => p.id === petId);
    if (pet) {
      pet.reviews.push(review);
    }
  }

}
