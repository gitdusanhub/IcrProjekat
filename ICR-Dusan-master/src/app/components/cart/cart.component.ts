import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { Pet } from '../../models/pet.model';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cart: Pet[] = [];

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cart = this.cartService.getCart();
    console.log('Korpa:', this.cart);
  }

  removeFromCart(pet: Pet) {
    this.cart = this.cart.filter(p => p.id !== pet.id);
    this.cartService.updateCart(this.cart);
  }

  clearCart() {
    this.cartService.clearCart();
    this.cart = [];
  }

  getTotalPrice(): number {
    return this.cart.reduce((sum, pet) => sum + pet.price, 0);
  }

  updateOrderStatus(pet: Pet): void {
    if (pet.status) {
      this.cartService.updateCart(this.cart); // Čuva status u korpi
    }
  }
}
