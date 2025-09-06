import { Component } from '@angular/core';
import { Pet } from '../../models/pet.model';
import { Router } from '@angular/router';
import { PetService } from '../../services/pet.service';

@Component({
  selector: 'app-pet-list',
  standalone: false,
  templateUrl: './pet-list.component.html',
  styleUrls: ['./pet-list.component.css']
})
export class PetListComponent {
  pets: Pet[] = [];
  filterType: string = '';
  filterName: string = '';
  filterAge: number | null = null;
  filterSize: string = '';
  filterOrigin: string = '';
  minPrice: number | null = null;
  maxPrice: number | null = null;

  constructor(private petService: PetService, private router: Router) {}

  ngOnInit(): void {
    this.pets = this.petService.getPets();
  }

  applyFilters(): void {
    console.log("Filtrirani ljubimci:", this.filteredPets);
  }

  get filteredPets(): Pet[] {
    return this.pets.filter(pet => {
      return (
        (this.filterType === '' || pet.type.toLowerCase().includes(this.filterType.toLowerCase())) &&
        (this.filterName === '' || pet.name.toLowerCase().includes(this.filterName.toLowerCase())) &&
        (this.filterAge === null || pet.age === this.filterAge) &&
        (this.filterSize === '' || pet.size.toLowerCase() === this.filterSize.toLowerCase()) &&
        (this.filterOrigin === '' || pet.origin.toLowerCase().includes(this.filterOrigin.toLowerCase())) &&
        (this.minPrice === null || pet.price >= this.minPrice) &&
        (this.maxPrice === null || pet.price <= this.maxPrice)
      );
    });
  }


  get selectedFilters(): { label: string, value: string }[] {
    const filters: { label: string, value: string }[] = [];

    if (this.filterType) filters.push({ label: 'Vrsta', value: this.filterType });
    if (this.filterAge !== null) filters.push({ label: 'Starost', value: `${this.filterAge} godine` });
    if (this.filterSize) filters.push({ label: 'Veličina', value: this.filterSize });
    if (this.filterOrigin) filters.push({ label: 'Poreklo', value: this.filterOrigin });
    if (this.minPrice !== null) filters.push({ label: 'Minimalna cena', value: `${this.minPrice}€` });
    if (this.maxPrice !== null) filters.push({ label: 'Maksimalna cena', value: `${this.maxPrice}€` });

    return filters;
  }

  goToDetail(petId: number) {
    this.router.navigate(['/pet', petId]);
  }
}
