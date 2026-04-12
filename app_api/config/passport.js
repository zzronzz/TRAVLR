const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const mongoose = require('mongoose');

// Load User model from Mongoose
const User = mongoose.model('users');

// Configure Passport to use Local Strategy for authentication
passport.use(new LocalStrategy(
  {
    usernameField: 'email' // use email instead of default username
  },
  (username, password, done) => {

    // Find user by email in database
    User.findOne({ email: username })
      .then(user => {

        // If user not found, return authentication failure
        if (!user) {
          return done(null, false, { message: 'User not found' });
        }

        // Validate password using model method
        if (!user.validPassword(password)) {
          return done(null, false, { message: 'Invalid password' });
        }

        // If authentication successful, return user object
        return done(null, user);
      })

      // Handle any database or server errors
      .catch(err => done(err));
  }
));