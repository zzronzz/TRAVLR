import { InjectionToken } from '@angular/core';

// Injection token used to safely access browser storage (localStorage)
// This allows Angular to inject the storage object where needed
export const BROWSER_STORAGE = new InjectionToken<Storage>('Browser Storage', {
  providedIn: 'root',              // makes it available application-wide
  factory: () => localStorage      // returns the browser's localStorage object
});

// Empty class placeholder (not required for functionality but kept for structure)
export class Storage {}