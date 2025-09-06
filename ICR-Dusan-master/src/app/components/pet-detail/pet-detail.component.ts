import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Pet } from '../../models/pet.model';
import { PetService } from '../../services/pet.service';
import { CartService } from '../../services/cart.service';
import { Review } from '../../models/pet.model';


@Component({
  selector: 'app-pet-detail',
  standalone: false,
  templateUrl: './pet-detail.component.html',
  styleUrls: ['./pet-detail.component.css']
})
export class PetDetailComponent {
  pet: Pet | undefined;
  comment: string = '';
  rating: number = 5;

  constructor(
    private route: ActivatedRoute,
    private petService: PetService,
    private cartService: CartService
  ) {
    const petId = Number(this.route.snapshot.paramMap.get('id'));
    this.pet = this.petService.getPetById(petId);
  }

  addToCart() {
    if (this.pet) {
      this.cartService.addToCart(this.pet);
      alert(`${this.pet.name} je dodat u korpu!`);
    }
  }

  addReview() {
    if (this.pet) {
      const newReview: Review = {
        author: 'Anonimni korisnik',
        rating: this.rating,
        comment: this.comment,
        text: this.comment
      };
      this.petService.addReview(this.pet.id, newReview);
      this.comment = '';
      this.rating = 0;
    }
  }


  get averageRating(): number {
    if (!this.pet || this.pet.reviews.length === 0) return 0;
    const sum = this.pet.reviews.reduce((acc, review) => acc + review.rating, 0);
    return sum / this.pet.reviews.length;
  }
}
