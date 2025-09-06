import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  user: User = {
    id: 0,
    name: '',
    email: '',
    password: '',
    address: '',
    phone: ''
  };

  constructor(private userService: UserService, private router: Router) {}

  register() {
    if (this.userService.register(this.user)) {
      alert('Registracija uspešna! Sada se možete prijaviti.');
      this.router.navigate(['/login']);
    } else {
      alert('Korisnik sa ovom email adresom već postoji.');
    }
  }
}
