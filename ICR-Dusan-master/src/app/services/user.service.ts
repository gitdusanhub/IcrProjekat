import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private loggedInUser: User | null = null;
  private loginStatus = new BehaviorSubject<boolean>(false); // Prati status prijave

  constructor() {
    const savedUser = localStorage.getItem('loggedInUser');
    if (savedUser) {
      this.loggedInUser = JSON.parse(savedUser);
      this.loginStatus.next(true);
    }
  }

  register(user: User): boolean {
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find((u: User) => u.email === user.email)) {
      return false; // Korisnik već postoji
    }
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  }

  login(email: string, password: string): boolean {
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find((user: User) => user.email === email && user.password === password);
    if (foundUser) {
      this.setLoggedInUser(foundUser);
      this.notifyLoginStatus(true);
      return true;
    }
    return false;
  }

  getUserByEmail(email: string): User | null {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.find((user: User) => user.email === email) || null;
  }

  setLoggedInUser(user: User) {
    this.loggedInUser = user;
    localStorage.setItem('loggedInUser', JSON.stringify(user));
    this.notifyLoginStatus(true);
  }

  getLoggedInUser(): User | null {
    return this.loggedInUser;
  }

  updateUser(updatedUser: User) {
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    users = users.map((user: User) => (user.email === updatedUser.email ? updatedUser : user));
    localStorage.setItem('users', JSON.stringify(users));
    this.setLoggedInUser(updatedUser);
  }

  logout() {
    this.loggedInUser = null;
    localStorage.removeItem('loggedInUser');
    this.notifyLoginStatus(false);
  }


  getLoginStatus() {
    return this.loginStatus.asObservable();
  }

  notifyLoginStatus(status: boolean) {
    this.loginStatus.next(status);
  }
}
