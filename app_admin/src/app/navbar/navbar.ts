import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule], // enables *ngIf and routerLink
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent {

  constructor(private authenticationService: AuthenticationService) {}

  // Check if user is logged in to control UI display
  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  // Logout user by clearing token and refreshing page
  public onLogout(): void {
    this.authenticationService.logout();
    window.location.reload(); // reload to update UI state
  }
}