import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-profile',
  standalone:false,
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user: User | null = null;

  constructor(private userService: UserService) {}

  ngOnInit(): void {

    this.user = this.userService.getLoggedInUser();


    this.userService.getLoginStatus().subscribe(status => {
      if (status) {
        this.user = this.userService.getLoggedInUser();
      } else {
        this.user = null;
      }
    });
  }

  updateUser(): void {
    if (this.user) {
      this.userService.updateUser(this.user);
      alert('Podaci su uspešno ažurirani!');
    }
  }
}
