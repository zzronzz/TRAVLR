import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripListing } from './trip-listing/trip-listing';
import { TripAdd } from './trip-add/trip-add';
import { NavbarComponent } from './navbar/navbar';
import { RouterModule } from '@angular/router';
import { AuthenticationService } from './services/authentication.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TripAdd, NavbarComponent, RouterModule],
  template: `
    <app-navbar></app-navbar>

    <div class="container mt-3">
      <h2 class="mb-4">Travlr Getaways Admin</h2>

      <app-trip-add *ngIf="isLoggedIn()"></app-trip-add>

      <router-outlet></router-outlet>
    </div>
    `
})
export class App {

  constructor(private authService: AuthenticationService) {}

  public isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }
}