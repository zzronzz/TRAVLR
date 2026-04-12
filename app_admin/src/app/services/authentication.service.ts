import { Inject, Injectable } from '@angular/core';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripDataService } from '../services/trip-data';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  constructor(
    @Inject(BROWSER_STORAGE) private storage: Storage, // inject browser localStorage
    private tripDataService: TripDataService           // service for API calls
  ) { }

  authResp: AuthResponse = new AuthResponse(); // stores authentication response

  // Retrieve JWT token from localStorage
  public getToken(): string {
    let out: any;
    out = this.storage.getItem('travlr-token');
    if (!out) {
      return '';
    }
    return out;
  }

  // Save JWT token to localStorage
  public saveToken(token: string): void {
    this.storage.setItem('travlr-token', token);
  }

  // Remove JWT token (used during logout)
  public logout(): void {
    this.storage.removeItem('travlr-token');
  }

  // Check if user is currently logged in
  // Decodes JWT and verifies expiration time
  public isLoggedIn(): boolean {
    const token: string = this.getToken();
    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp > (Date.now() / 1000);
    } else {
      return false;
    }
  }

  // Get current user details from JWT payload
  public getCurrentUser(): User {
    const token: string = this.getToken();
    const { email, name } = JSON.parse(atob(token.split('.')[1]));
    return { email, name } as User;
  }

  // Login method calls backend API and returns observable
  // Token handling is done in the component after response
  public login(user: User, passwd: string) {
    return this.tripDataService.login(user, passwd);
  }

  // Register method calls backend API and returns observable
  public register(user: User, passwd: string) {
    return this.tripDataService.register(user, passwd);
  }
}