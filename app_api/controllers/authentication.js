const mongoose = require('mongoose');
const passport = require('passport');

// Load User model
const User = mongoose.model('users');

// REGISTER
// Creates a new user account and returns a JWT token
const register = (req, res) => {

  // Validate required fields
  if (!req.body.name || !req.body.email || !req.body.password) {
    return res.status(400).json({ message: 'All fields required' });
  }

  // Create new user instance
  const user = new User();
  user.name = req.body.name;
  user.email = req.body.email;

  // Securely hash and store password
  user.setPassword(req.body.password);

  // Save user to database
  user.save()
    .then(() => {
      // Generate JWT after successful registration
      const token = user.generateJWT();
      res.status(200).json({ token });
    })
    .catch(err => {
      // Handle validation or database errors
      res.status(400).json(err);
    });
};

// LOGIN
// Authenticates user credentials and returns JWT token
const login = (req, res, next) => {

  // Validate required fields
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({ message: 'All fields required' });
  }

  // Use Passport Local Strategy to authenticate
  passport.authenticate('local', (err, user, info) => {

    // Handle server errors
    if (err) {
      return res.status(404).json(err);
    }

    // If authentication successful, generate JWT
    if (user) {
      const token = user.generateJWT();
      return res.status(200).json({ token });
    } else {
      // If authentication fails, return error message
      return res.status(401).json(info);
    }
  })(req, res, next);
};

// Export controller methods
module.exports = {
  register,
  login
};