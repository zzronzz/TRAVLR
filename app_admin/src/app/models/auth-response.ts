// Defines the structure of the authentication response from the backend
// Used to store the JWT token returned after login or registration
export class AuthResponse {
  token: string;  // JSON Web Token used for authenticated requests

  constructor() {
    // Initialize token as empty string
    this.token = '';
  }
}