const mongoose = require('mongoose');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

// Define user schema for authentication
// Stores email, name, and encrypted password (hash + salt)
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true }, // unique user identifier
  name: { type: String, required: true },                // display name
  hash: String,                                          // hashed password
  salt: String                                           // random salt for hashing
});

// Method to set user password securely
// Generates a random salt and hashes the password using PBKDF2
userSchema.methods.setPassword = function(password){
  this.salt = crypto.randomBytes(16).toString('hex'); // generate random salt
  this.hash = crypto.pbkdf2Sync(password, this.salt, 1000, 64, 'sha512').toString('hex'); // hash password
};

// Method to validate entered password during login
// Re-hashes input password and compares with stored hash
userSchema.methods.validPassword = function(password) {
  const hash = crypto.pbkdf2Sync(password, this.salt, 1000, 64, 'sha512').toString('hex');
  return this.hash === hash;
};

// Method to generate JWT token after successful authentication
// Token includes user info and expires in 1 hour
userSchema.methods.generateJWT = function() {
  return jwt.sign(
    {
      _id: this._id,
      email: this.email,
      name: this.name
    },
    process.env.JWT_SECRET, // secret key stored in environment variable
    { expiresIn: '1h' }     // token expiration time
  );
};

// Register model with Mongoose
const User = mongoose.model('users', userSchema);

// Export model for use in controllers and authentication logic
module.exports = User;