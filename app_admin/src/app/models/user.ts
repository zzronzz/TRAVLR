// Defines the structure for a user object on the frontend
// Used to store and pass user data during login and registration
export class User {
  email: string;  // user email used for authentication
  name: string;   // user display name

  constructor() {
    // Initialize properties to empty strings
    this.email = '';
    this.name = '';
  }
}