
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { Component, EventEmitter, Output } from '@angular/core';


@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  isLoggedIn: boolean = false;
  chatbotVisible = false;

  constructor(private userService: UserService, private router: Router) {}

  ngOnInit(): void {
    this.userService.getLoginStatus().subscribe(status => {
      this.isLoggedIn = status;
    });
  }

  toggleChatbot() {
    this.chatbotVisible = !this.chatbotVisible;
  }

  logout(): void {
    this.userService.logout();
    this.router.navigate(['/login']);
  }

  @Output() toggleChat = new EventEmitter<void>();

  emitToggleChat() {
    this.toggleChat.emit();
  }

}
