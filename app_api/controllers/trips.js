// Import mongoose and Trip model
const mongoose = require('mongoose');
const Trip = require('../models/travlr');

// Reference the trips collection
const Model = mongoose.model('trips');

// GET: Retrieve all trips
// Used by Angular to display all trip cards
const tripsList = async (req, res) => {
    try {
        const q = await Model.find({}).exec();

        // If no data found, return empty array with 200 status
        if (!q || q.length === 0) {
            return res
                .status(200)
                .json([]);
        }

        // Return all trips
        return res
            .status(200)
            .json(q);

    } catch (err) {
        // Server error
        return res
            .status(500)
            .json(err);
    }
};

// GET: Retrieve a single trip by tripCode
// Used when fetching a specific trip record
const tripsFindByCode = async (req, res) => {
    const q = await Model
        .find({ code: req.params.tripCode })
        .exec();

    // If no trip found, return 404
    if (!q || q.length === 0) {
        return res
            .status(404)
            .json({ message: "tripCode not found" });
    } else {
        // Return matching trip
        return res
            .status(200)
            .json(q);
    }
};

// POST: Add a new trip
// Called when user submits Add Trip form
const tripsAdd = async (req, res) => {
    try {
        const trip = await Model.create({
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description
        });

        // Return created trip
        res.status(201).json(trip);

    } catch (err) {
        // Validation or request error
        res.status(400).json(err);
    }
};

// DELETE: Remove a trip by ID
// Called when user clicks Delete button in UI
const tripsDelete = async (req, res) => {
  try {
    await Model.findByIdAndDelete(req.params.tripId);

    // Return no content after successful deletion
    res.status(204).json(null);
  } catch (err) {
    res.status(400).json(err);
  }
};

// PUT: Update an existing trip by ID
// Called when user edits and submits a trip
const tripsUpdate = async (req, res) => {
  try {
    const trip = await Model.findByIdAndUpdate(
      req.params.tripId,
      req.body,
      { new: true } // return updated document
    );

    // Return updated trip
    res.status(200).json(trip);
  } catch (err) {
    res.status(400).json(err);
  }
};

// Export all controller methods
module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAdd,
    tripsUpdate,
    tripsDelete
};