import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-login',
  standalone:false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private userService: UserService, private router: Router) {}

  login() {
    const user = this.userService.getUserByEmail(this.email);

    if (user) {
      if (user.password === this.password) {
        this.userService.setLoggedInUser(user); // Postavlja prijavljenog korisnika
        this.userService.notifyLoginStatus(true);
        alert('Uspešno ste prijavljeni!');
        this.router.navigate(['/profile']);
      } else {
        this.errorMessage = 'Neispravna lozinka';
      }
    } else {
      this.errorMessage = 'Korisnik ne postoji';
    }
  }
}
