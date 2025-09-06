import { Injectable } from '@angular/core';
import { Pet } from '../models/pet.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart: Pet[] = [];

  getCart(): Pet[] {
    return this.cart;
  }

  addToCart(pet: Pet): void {
    this.cart.push({ ...pet, status: 'u toku' });
  }

  removeFromCart(petId: number): void {
    this.cart = this.cart.filter(pet => pet.id !== petId);
  }

  updateStatus(petId: number, newStatus: 'u toku' | 'preuzeto' | 'otkazano'): void {
    const pet = this.cart.find(p => p.id === petId);
    if (pet) {
      pet.status = newStatus;
    }
  }
  updateCart(updatedCart: Pet[]): void {
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  }

  clearCart(): void {
    localStorage.removeItem('cart');
  }

}
