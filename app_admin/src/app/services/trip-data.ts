import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';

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

  // LOGIN: Call backend login endpoint and return JWT
  login(user: User, passwd: string): Observable<AuthResponse> {
    return this.handleAuthAPICall('login', user, passwd);
  }

  // REGISTER: Call backend register endpoint and return JWT
  register(user: User, passwd: string): Observable<AuthResponse> {
    return this.handleAuthAPICall('register', user, passwd);
  }

  // Helper method for login/register API calls
  private handleAuthAPICall(endpoint: string, user: User, passwd: string): Observable<AuthResponse> {
    const formData = {
      name: user.name,
      email: user.email,
      password: passwd
    };

    return this.http.post<AuthResponse>(`${this.apiBaseUrl}/${endpoint}`, formData);
  }
}