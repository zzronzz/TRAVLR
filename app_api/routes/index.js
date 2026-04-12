const jwt = require('jsonwebtoken');

const authController = require('../controllers/authentication');

// Import Express and create router
const express = require('express');
const router = express.Router();

// Import controller functions for trips
const ctrlTrips = require('../controllers/trips');

function authenticateJWT(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    console.log('No Authorization header');
    return res.sendStatus(401);
  }

  const token = authHeader.split(' ')[1];

  if (!token) {
    console.log('No token');
    return res.sendStatus(401);
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      console.log('Invalid token');
      return res.sendStatus(401);
    }

    req.auth = user;
    next();
  });
}

// GET: Retrieve all trips
// Called by Angular to display trip listings
router.get('/trips', ctrlTrips.tripsList);

// GET: Retrieve a single trip by tripCode
// Used when fetching specific trip data
router.get('/trips/:tripCode', ctrlTrips.tripsFindByCode);

// POST: Create a new trip
// Triggered when user submits Add Trip form
router.post('/trips', authenticateJWT, ctrlTrips.tripsAdd);

// PUT: Update an existing trip by ID
// Triggered when user edits and submits a trip
router.put('/trips/:tripId', authenticateJWT, ctrlTrips.tripsUpdate);

// DELETE: Remove a trip by ID
// Triggered when user clicks Delete button
router.delete('/trips/:tripId', authenticateJWT, ctrlTrips.tripsDelete);

router.post('/register', authController.register);
router.post('/login', authController.login);

// Export router for use in app.js
module.exports = router;