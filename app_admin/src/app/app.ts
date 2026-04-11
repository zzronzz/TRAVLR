import { Component } from '@angular/core';
import { TripListing } from './trip-listing/trip-listing';
import { TripAdd } from './trip-add/trip-add';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TripListing, TripAdd],
  template: `
  <div class="container mt-3">
    <h2 class="mb-4">Travlr Getaways Admin</h2>

    <app-trip-add></app-trip-add>
    <app-trip-listing></app-trip-listing>
  </div>
`
})
export class App {}