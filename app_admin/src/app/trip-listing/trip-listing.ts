import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripCard } from '../trip-card/trip-card';
import { TripDataService } from '../services/trip-data';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [TripCard, CommonModule],
  templateUrl: './trip-listing.html',
  styleUrls: ['./trip-listing.css']
})
export class TripListing {

  trips$: Observable<any[]>;

  constructor(private tripService: TripDataService) {
    this.trips$ = this.tripService.getTrips(); // ✅ MUST call function
  }
}