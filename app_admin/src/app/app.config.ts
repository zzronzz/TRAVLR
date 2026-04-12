import { ApplicationConfig } from '@angular/core';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { LoginComponent } from './login/login';
import { TripListing } from './trip-listing/trip-listing';
import { TripAdd } from './trip-add/trip-add';
import { authInterceptProvider } from './utils/jwt-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withInterceptorsFromDi()), // FIX: enables interceptor
    provideRouter([
      { path: '', component: TripListing },     // homepage
      { path: 'add', component: TripAdd },      // add trip page
      { path: 'login', component: LoginComponent }
    ]),
    authInterceptProvider
  ]
};