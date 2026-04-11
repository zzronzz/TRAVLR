import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Service used to communicate with Express backend API
@Injectable({
  providedIn: 'root'
})
export class TripDataService {

  // Base URL for all API requests
  private apiBaseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  // GET: Retrieve all trips
  // Used by TripListing component to display trip cards
  getTrips(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiBaseUrl}/trips`);
  }

  // POST: Add a new trip
  // Called when user submits Add Trip form
  addTrip(trip: any) {
    return this.http.post(`${this.apiBaseUrl}/trips`, trip);
  }

  // DELETE: Remove a trip by ID
  // Called when user clicks Delete button in TripCard
  deleteTrip(id: string) {
    return this.http.delete(`${this.apiBaseUrl}/trips/${id}`);
  }
  
  // PUT: Update an existing trip by ID
  // Called when user edits and submits a trip
  updateTrip(id: string, trip: any) {
    return this.http.put(`${this.apiBaseUrl}/trips/${id}`, trip);
  }
}