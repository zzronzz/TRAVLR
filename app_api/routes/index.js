// Import Express and create router
const express = require('express');
const router = express.Router();

// Import controller functions for trips
const ctrlTrips = require('../controllers/trips');

// GET: Retrieve all trips
// Called by Angular to display trip listings
router.get('/trips', ctrlTrips.tripsList);

// GET: Retrieve a single trip by tripCode
// Used when fetching specific trip data
router.get('/trips/:tripCode', ctrlTrips.tripsFindByCode);

// POST: Create a new trip
// Triggered when user submits Add Trip form
router.post('/trips', ctrlTrips.tripsAdd);

// PUT: Update an existing trip by ID
// Triggered when user edits and submits a trip
router.put('/trips/:tripId', ctrlTrips.tripsUpdate);

// DELETE: Remove a trip by ID
// Triggered when user clicks Delete button
router.delete('/trips/:tripId', ctrlTrips.tripsDelete);

// Export router for use in app.js
module.exports = router;